(function () {
  const parts = location.pathname.split('/').filter(Boolean);
  const gameMarker = parts.lastIndexOf('games');
  const slug = gameMarker >= 0 ? parts[gameMarker + 1] : new URLSearchParams(location.search).get('game');
  const game = GAMES.find(item => item.slug === slug) || GAMES[0];
  const ui = {
    area: document.querySelector('#playArea'), feedback: document.querySelector('#feedback'),
    title: document.querySelector('#gameTitle'), description: document.querySelector('#gameDescription'),
    badge: document.querySelector('#gameBadge'), category: document.querySelector('#categoryLabel'),
    score: document.querySelector('#scoreValue'), best: document.querySelector('#bestValue'),
    level: document.querySelector('#levelLabel'), mode: document.querySelector('#modeLabel'),
    progress: document.querySelector('#levelProgress'), track: document.querySelector('#levelTrack'),
    restart: document.querySelector('#restartButton'), sound: document.querySelector('#soundToggle'),
    toast: document.querySelector('#toast')
  };
  const progressStore = JSON.parse(localStorage.getItem('clickUniverseProgress') || '{}');
  let levelIndex = 0;
  let score = 0;
  let mistakes = 0;
  let locked = false;
  let audioContext;

  const modeNames = { choice: '选择一个', match: '点击配对', order: '按顺序点击', spell: '字母拼写', build: '拼出句子', collect: '找出全部', memory: '记忆翻牌' };
  document.title = `${game.title} · 点击小宇宙`;
  document.documentElement.style.setProperty('--game-accent', game.color);
  document.documentElement.style.setProperty('--game-soft', game.soft);
  ui.title.textContent = game.title;
  ui.description.textContent = game.description;
  ui.badge.textContent = game.icon;
  ui.category.textContent = game.category;
  ui.best.textContent = progressStore[game.slug]?.best ?? '—';
  ui.track.replaceChildren(...game.levels.map((_, index) => {
    const dot = document.createElement('span');
    dot.className = 'level-dot';
    dot.setAttribute('aria-label', `第 ${index + 1} 关`);
    return dot;
  }));

  function shuffled(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function beep(frequency = 620, duration = .06) {
    if (localStorage.getItem('clickUniverseMuted') === '1') return;
    try {
      audioContext ||= new AudioContext();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.035, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch (_) {}
  }

  function showToast(message) {
    ui.toast.textContent = message;
    ui.toast.classList.add('show');
    setTimeout(() => ui.toast.classList.remove('show'), 1300);
  }

  function button(label, className = 'answer-button') {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.textContent = label;
    return element;
  }

  function updateDots() {
    [...ui.track.children].forEach((dot, index) => {
      dot.className = `level-dot${index < levelIndex ? ' done' : index === levelIndex && levelIndex < 5 ? ' active' : ''}`;
    });
  }

  function startScreen() {
    ui.area.innerHTML = `<div class="start-screen"><div class="start-icon">${game.icon}</div><span class="prompt-kicker">第 ${String(game.id).padStart(2, '0')} 个游戏 · 共 5 关</span><h2>${game.title}</h2><p>${game.description} 全程没有时间限制，选对后点击“下一关”才会继续。</p><button class="primary-button" id="startGame" type="button">▶ 开始第 1 关</button></div>`;
    ui.level.textContent = '准备开始';
    ui.mode.textContent = '纯鼠标点击';
    ui.progress.style.width = '0%';
    ui.feedback.textContent = '';
    ui.feedback.className = 'feedback';
    updateDots();
    document.querySelector('#startGame').addEventListener('click', renderLevel);
  }

  function levelFrame(level) {
    mistakes = 0;
    locked = false;
    ui.feedback.textContent = '';
    ui.feedback.className = 'feedback';
    ui.level.textContent = `第 ${levelIndex + 1} 关 / 5`;
    ui.mode.textContent = modeNames[level.type] || '点击挑战';
    ui.progress.style.width = `${(levelIndex + 1) * 20}%`;
    updateDots();
    const view = document.createElement('div');
    view.className = 'level-view';
    view.innerHTML = `<span class="prompt-kicker">LEVEL ${levelIndex + 1}</span><h2>${level.prompt}</h2>${level.visual ? `<div class="visual-clue">${level.visual}</div>` : ''}`;
    ui.area.replaceChildren(view);
    return view;
  }

  function wrong(message = '再想一想，选对后才能继续。') {
    mistakes++;
    ui.feedback.textContent = message;
    ui.feedback.className = 'feedback bad';
    beep(180, .08);
  }

  function completeLevel(message = '答对了！') {
    if (locked) return;
    locked = true;
    const points = Math.max(50, 100 - mistakes * 10);
    score += points;
    ui.score.textContent = score;
    ui.feedback.replaceChildren();
    const result = document.createElement('span');
    result.textContent = `${message}  +${points} 分`;
    const nextButton = button(levelIndex === game.levels.length - 1 ? '完成游戏 →' : '下一关 →', 'primary-button next-level-button');
    nextButton.addEventListener('click', () => {
      levelIndex++;
      if (levelIndex >= game.levels.length) finishGame();
      else renderLevel();
    });
    ui.feedback.append(result, nextButton);
    ui.feedback.className = 'feedback good';
    beep(720, .08);
  }

  function renderChoice(level, view) {
    const grid = document.createElement('div');
    grid.className = 'answer-grid';
    shuffled(level.options).forEach(option => {
      const item = button(option);
      item.addEventListener('click', () => {
        if (locked) return;
        if (option === level.answer) {
          item.classList.add('correct');
          completeLevel('选择正确！');
        } else {
          item.classList.remove('wrong');
          void item.offsetWidth;
          item.classList.add('wrong');
          wrong();
        }
      });
      grid.append(item);
    });
    view.append(grid);
  }

  function renderMatch(level, view) {
    const wrapper = document.createElement('div');
    wrapper.className = 'match-grid';
    const left = document.createElement('div');
    const right = document.createElement('div');
    left.className = right.className = 'match-column';
    let leftPick = null;
    let rightPick = null;
    let matches = 0;
    const check = () => {
      if (!leftPick || !rightPick) return;
      if (leftPick.dataset.key === rightPick.dataset.key) {
        leftPick.classList.add('matched');
        rightPick.classList.add('matched');
        leftPick.classList.remove('picked');
        rightPick.classList.remove('picked');
        matches++;
        leftPick = rightPick = null;
        beep(610);
        if (matches === level.pairs.length) completeLevel('全部配对成功！');
      } else {
        const oldLeft = leftPick;
        const oldRight = rightPick;
        oldLeft.classList.add('wrong');
        oldRight.classList.add('wrong');
        wrong('这两个还不是一对。');
        setTimeout(() => {
          oldLeft.classList.remove('picked', 'wrong');
          oldRight.classList.remove('picked', 'wrong');
        }, 350);
        leftPick = rightPick = null;
      }
    };
    shuffled(level.pairs.map((pair, index) => ({ label: pair[0], key: index }))).forEach(data => {
      const item = button(data.label, 'tile-button');
      item.dataset.key = data.key;
      item.addEventListener('click', () => {
        if (locked || item.classList.contains('matched')) return;
        if (leftPick) leftPick.classList.remove('picked');
        leftPick = item;
        item.classList.add('picked');
        check();
      });
      left.append(item);
    });
    shuffled(level.pairs.map((pair, index) => ({ label: pair[1], key: index }))).forEach(data => {
      const item = button(data.label, 'tile-button');
      item.dataset.key = data.key;
      item.addEventListener('click', () => {
        if (locked || item.classList.contains('matched')) return;
        if (rightPick) rightPick.classList.remove('picked');
        rightPick = item;
        item.classList.add('picked');
        check();
      });
      right.append(item);
    });
    wrapper.append(left, right);
    view.append(wrapper);
  }

  function renderOrder(level, view) {
    const target = document.createElement('div');
    target.className = 'order-target';
    target.textContent = '从第一项开始';
    const bank = document.createElement('div');
    bank.className = 'order-bank';
    let next = 0;
    shuffled(level.items).forEach(label => {
      const item = button(label, 'word-chip');
      item.addEventListener('click', () => {
        if (locked || item.classList.contains('used')) return;
        if (label === level.items[next]) {
          if (next === 0) target.textContent = '';
          const placed = document.createElement('span');
          placed.className = 'placed-chip';
          placed.textContent = label;
          target.append(placed);
          item.classList.add('used');
          next++;
          beep(610);
          if (next === level.items.length) completeLevel('顺序完全正确！');
        } else wrong(`下一项应该是“${level.items[next]}”。`);
      });
      bank.append(item);
    });
    view.append(target, bank);
  }

  function renderBuild(level, view) {
    const words = level.answer.split(/\s+/);
    const target = document.createElement('div');
    target.className = 'sentence-target';
    target.textContent = '点击词语，把句子放在这里';
    const bank = document.createElement('div');
    bank.className = 'word-bank';
    let next = 0;
    shuffled(words.map((label, index) => ({ label, index }))).forEach(data => {
      const item = button(data.label, 'word-chip');
      item.addEventListener('click', () => {
        if (locked || item.classList.contains('used')) return;
        if (data.index === next) {
          if (next === 0) target.textContent = '';
          const placed = document.createElement('span');
          placed.className = 'placed-chip';
          placed.textContent = data.label;
          target.append(placed);
          item.classList.add('used');
          next++;
          beep(610);
          if (next === words.length) completeLevel('句子拼好了！');
        } else wrong(`请先点击第 ${next + 1} 个词。`);
      });
      bank.append(item);
    });
    view.append(target, bank);
  }

  function renderSpell(level, view) {
    const answer = [...level.answer];
    const target = document.createElement('div');
    target.className = 'spell-target';
    target.textContent = '_ '.repeat(answer.length).trim();
    const bank = document.createElement('div');
    bank.className = 'letter-bank';
    let next = 0;
    shuffled(answer.map((label, index) => ({ label, index }))).forEach(data => {
      const item = button(data.label, 'letter-key');
      item.addEventListener('click', () => {
        if (locked || item.classList.contains('used')) return;
        if (data.label === answer[next]) {
          item.classList.add('used');
          next++;
          target.textContent = answer.map((letter, index) => index < next ? letter : '_').join(' ');
          beep(610);
          if (next === answer.length) completeLevel('拼写正确！');
        } else wrong(`下一个字母不是 ${data.label}。`);
      });
      bank.append(item);
    });
    view.append(target, bank);
  }

  function renderCollect(level, view) {
    const grid = document.createElement('div');
    grid.className = 'answer-grid';
    const found = new Set();
    shuffled(level.options).forEach(option => {
      const item = button(option);
      item.addEventListener('click', () => {
        if (locked || found.has(option)) return;
        if (level.answers.includes(option)) {
          found.add(option);
          item.classList.add('selected', 'correct');
          beep(610);
          ui.feedback.textContent = `已找到 ${found.size} / ${level.answers.length} 个`;
          ui.feedback.className = 'feedback good';
          if (found.size === level.answers.length) completeLevel('全部找到了！');
        } else {
          item.classList.remove('wrong');
          void item.offsetWidth;
          item.classList.add('wrong');
          wrong('这个不属于目标类别。');
        }
      });
      grid.append(item);
    });
    view.append(grid);
  }

  function renderMemory(level, view) {
    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    const cards = shuffled(level.pairs.flatMap((pair, key) => pair.map(label => ({ label, key }))));
    let open = [];
    let matched = 0;
    cards.forEach(data => {
      const item = button(data.label, 'memory-card');
      item.dataset.key = data.key;
      item.addEventListener('click', () => {
        if (locked || open.length === 2 || item.classList.contains('open') || item.classList.contains('matched')) return;
        item.classList.add('open');
        open.push(item);
        if (open.length === 2) {
          if (open[0].dataset.key === open[1].dataset.key) {
            open.forEach(card => card.classList.replace('open', 'matched'));
            open = [];
            matched++;
            beep(610);
            if (matched === level.pairs.length) completeLevel('记忆配对完成！');
          } else {
            const current = [...open];
            beep(180, .08);
            setTimeout(() => current.forEach(card => card.classList.remove('open')), 550);
            open = [];
            wrong('这两张不一样，再试一次。');
          }
        }
      });
      grid.append(item);
    });
    view.append(grid);
  }

  function renderLevel() {
    const level = game.levels[levelIndex];
    const view = levelFrame(level);
    const renderers = { choice: renderChoice, match: renderMatch, order: renderOrder, spell: renderSpell, build: renderBuild, collect: renderCollect, memory: renderMemory };
    (renderers[level.type] || renderChoice)(level, view);
  }

  function finishGame() {
    updateDots();
    [...ui.track.children].forEach(dot => dot.className = 'level-dot done');
    const oldBest = Number(progressStore[game.slug]?.best || 0);
    const best = Math.max(oldBest, score);
    progressStore[game.slug] = { completed: true, best };
    localStorage.setItem('clickUniverseProgress', JSON.stringify(progressStore));
    ui.best.textContent = best;
    ui.level.textContent = '5 关全部完成';
    ui.mode.textContent = '挑战完成';
    ui.progress.style.width = '100%';
    const nextGame = GAMES[game.id % GAMES.length];
    ui.area.innerHTML = `<div class="finish-screen"><div class="finish-icon">★</div><span class="prompt-kicker">GAME COMPLETE</span><h2>恭喜，五关通关！</h2><p>你完成了「${game.title}」。进度已经保存在这台设备上。</p><div class="finish-stats"><div><strong>${score}</strong><span>本局得分</span></div><div><strong>${best}</strong><span>历史最佳</span></div></div><div class="finish-actions"><a class="primary-button" href="../${nextGame.slug}/">→ 下一款游戏</a><a class="secondary-button" href="../../index.html">返回大厅</a></div></div>`;
    ui.feedback.textContent = '';
    showToast('通关进度已保存');
  }

  function restart() {
    levelIndex = 0;
    score = 0;
    ui.score.textContent = '0';
    startScreen();
  }

  ui.restart.addEventListener('click', restart);
  ui.sound.addEventListener('click', () => {
    const muted = localStorage.getItem('clickUniverseMuted') === '1';
    localStorage.setItem('clickUniverseMuted', muted ? '0' : '1');
    ui.sound.textContent = muted ? '♫' : '🔇';
    ui.sound.title = muted ? '声音已开启' : '声音已关闭';
    showToast(muted ? '声音已开启' : '声音已关闭');
  });
  if (localStorage.getItem('clickUniverseMuted') === '1') ui.sound.textContent = '🔇';
  startScreen();
})();
