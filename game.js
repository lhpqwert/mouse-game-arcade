(function () {
  const slug = location.pathname.split('/').filter(Boolean).at(-1) || new URLSearchParams(location.search).get('game');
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
  const progressStore = JSON.parse(localStorage.getItem('englishArcadeProgress') || '{}');
  let levelIndex = 0;
  let score = 0;
  let mistakes = 0;
  let locked = false;
  let audioContext;

  const modeNames = { choice: 'Choose one', match: 'Match pairs', order: 'Click in order', spell: 'Spell it', build: 'Build a sentence', collect: 'Choose all', memory: 'Memory pairs' };
  document.title = `${game.title} · Click & Learn`;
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
    dot.setAttribute('aria-label', `Level ${index + 1}`);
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
    if (localStorage.getItem('englishArcadeMuted') === '1') return;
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

  function startScreen() {
    ui.area.innerHTML = `<div class="start-screen"><div class="start-icon">${game.icon}</div><span class="prompt-kicker">GAME ${String(game.id).padStart(2, '0')} · 5 LEVELS</span><h2>${game.title}</h2><p>${game.description} Click the answers, tiles or cards to complete every level.</p><button class="primary-button" id="startGame" type="button">▶ Start level 1</button></div>`;
    ui.level.textContent = 'Ready to play';
    ui.mode.textContent = 'Mouse only';
    ui.progress.style.width = '0%';
    updateDots();
    document.querySelector('#startGame').addEventListener('click', renderLevel);
  }

  function updateDots() {
    [...ui.track.children].forEach((dot, index) => {
      dot.className = `level-dot${index < levelIndex ? ' done' : index === levelIndex && levelIndex < 5 ? ' active' : ''}`;
    });
  }

  function levelFrame(level) {
    mistakes = 0;
    locked = false;
    ui.feedback.textContent = '';
    ui.feedback.className = 'feedback';
    ui.level.textContent = `Level ${levelIndex + 1} of 5`;
    ui.mode.textContent = modeNames[level.type] || 'Challenge';
    ui.progress.style.width = `${(levelIndex + 1) * 20}%`;
    updateDots();
    const view = document.createElement('div');
    view.className = 'level-view';
    view.innerHTML = `<span class="prompt-kicker">LEVEL ${levelIndex + 1}</span><h2>${level.prompt}</h2>${level.visual ? `<div class="visual-clue">${level.visual}</div>` : ''}`;
    ui.area.replaceChildren(view);
    return view;
  }

  function wrong(message = 'Try another answer.') {
    mistakes++;
    ui.feedback.textContent = message;
    ui.feedback.className = 'feedback bad';
    beep(180, .08);
  }

  function completeLevel(message = 'Great job!') {
    if (locked) return;
    locked = true;
    const points = Math.max(50, 100 - mistakes * 10);
    score += points;
    ui.score.textContent = score;
    ui.feedback.textContent = `${message} +${points}`;
    ui.feedback.className = 'feedback good';
    beep(720, .08);
    setTimeout(() => {
      levelIndex++;
      if (levelIndex >= game.levels.length) finishGame();
      else renderLevel();
    }, 850);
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
          completeLevel('Correct!');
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
        if (matches === level.pairs.length) completeLevel('All pairs matched!');
      } else {
        const oldLeft = leftPick;
        const oldRight = rightPick;
        oldLeft.classList.add('wrong');
        oldRight.classList.add('wrong');
        wrong('Those do not match yet.');
        setTimeout(() => {
          oldLeft.classList.remove('picked', 'wrong');
          oldRight.classList.remove('picked', 'wrong');
        }, 450);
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
    target.textContent = 'Click the first item';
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
          if (next === level.items.length) completeLevel('Perfect order!');
        } else wrong(`Look for “${level.items[next]}” next.`);
      });
      bank.append(item);
    });
    view.append(target, bank);
  }

  function renderBuild(level, view) {
    const words = level.answer.split(' ');
    const target = document.createElement('div');
    target.className = 'sentence-target';
    target.textContent = 'Build the sentence here';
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
          if (next === words.length) completeLevel('Sentence complete!');
        } else wrong(`Choose word ${next + 1}.`);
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
          if (next === answer.length) completeLevel('Spelled correctly!');
        } else wrong(`The next letter is not “${data.label}”.`);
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
          ui.feedback.textContent = `${found.size} of ${level.answers.length} found`;
          ui.feedback.className = 'feedback good';
          if (found.size === level.answers.length) completeLevel('You found them all!');
        } else {
          item.classList.remove('wrong');
          void item.offsetWidth;
          item.classList.add('wrong');
          wrong('That one does not belong.');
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
            if (matched === level.pairs.length) completeLevel('Memory cleared!');
          } else {
            const current = [...open];
            mistakes++;
            beep(180, .08);
            setTimeout(() => current.forEach(card => card.classList.remove('open')), 650);
            open = [];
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
    localStorage.setItem('englishArcadeProgress', JSON.stringify(progressStore));
    ui.best.textContent = best;
    ui.level.textContent = 'All levels complete';
    ui.mode.textContent = 'Great work';
    ui.progress.style.width = '100%';
    const nextGame = GAMES[game.id % GAMES.length];
    ui.area.innerHTML = `<div class="finish-screen"><div class="finish-icon">🏆</div><span class="prompt-kicker">GAME COMPLETE</span><h2>Five levels cleared!</h2><p>You finished ${game.title}. Your progress has been saved on this device.</p><div class="finish-stats"><div><strong>${score}</strong><span>final score</span></div><div><strong>${best}</strong><span>best score</span></div></div><div class="finish-actions"><a class="primary-button" href="../${nextGame.slug}/">▶ Next game</a><a class="secondary-button" href="../../index.html">All games</a></div></div>`;
    ui.feedback.textContent = '';
    showToast('Progress saved');
  }

  function restart() {
    levelIndex = 0;
    score = 0;
    ui.score.textContent = '0';
    startScreen();
  }

  ui.restart.addEventListener('click', restart);
  ui.sound.addEventListener('click', () => {
    const muted = localStorage.getItem('englishArcadeMuted') === '1';
    localStorage.setItem('englishArcadeMuted', muted ? '0' : '1');
    ui.sound.textContent = muted ? '♪' : '×';
    ui.sound.title = muted ? 'Sound on' : 'Sound off';
    showToast(muted ? 'Sound on' : 'Sound off');
  });
  if (localStorage.getItem('englishArcadeMuted') === '1') ui.sound.textContent = '×';
  startScreen();
})();
