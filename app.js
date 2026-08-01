(function () {
  const grid = document.querySelector('#gameGrid');
  const filters = document.querySelector('#filters');
  const search = document.querySelector('#gameSearch');
  const empty = document.querySelector('#emptyState');
  const progress = JSON.parse(localStorage.getItem('clickUniverseProgress') || '{}');
  let activeCategory = '全部';

  const categories = ['全部', ...new Set(GAMES.map(game => game.category))];
  categories.forEach(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `filter${category === '全部' ? ' active' : ''}`;
    button.textContent = category;
    button.addEventListener('click', () => {
      activeCategory = category;
      filters.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
      render();
    });
    filters.append(button);
  });

  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = GAMES.filter(game => (activeCategory === '全部' || game.category === activeCategory) &&
      `${game.title} ${game.category} ${game.description}`.toLowerCase().includes(query));
    grid.replaceChildren(...visible.map(game => {
      const card = document.createElement('a');
      const done = progress[game.slug]?.completed;
      card.className = `game-card${done ? ' completed' : ''}`;
      card.href = `games/${game.slug}/`;
      card.style.setProperty('--accent', game.color);
      card.innerHTML = `<div class="card-top"><span class="card-number">${String(game.id).padStart(2, '0')}</span><span class="completion-mark">${done ? '✓ 已完成' : '5 关'}</span></div><div class="card-icon" aria-hidden="true">${game.icon}</div><span class="card-category">${game.category}</span><h3>${game.title}</h3><p>${game.description}</p><div class="card-action"><span>进入游戏</span><b>→</b></div>`;
      return card;
    }));
    empty.hidden = visible.length > 0;
  }

  search.addEventListener('input', render);
  document.querySelector('#surpriseButton').addEventListener('click', () => {
    const unfinished = GAMES.filter(game => !progress[game.slug]?.completed);
    const pool = unfinished.length ? unfinished : GAMES;
    location.href = `games/${pool[Math.floor(Math.random() * pool.length)].slug}/`;
  });

  const completeCount = Object.values(progress).filter(item => item.completed).length;
  document.querySelector('#progressSummary').textContent = `已完成 ${completeCount} / 60 个游戏`;
  const soundButton = document.querySelector('#soundToggle');
  soundButton.addEventListener('click', () => {
    const muted = localStorage.getItem('clickUniverseMuted') === '1';
    localStorage.setItem('clickUniverseMuted', muted ? '0' : '1');
    soundButton.textContent = muted ? '♫' : '🔇';
    soundButton.title = muted ? '声音已开启' : '声音已关闭';
  });
  if (localStorage.getItem('clickUniverseMuted') === '1') soundButton.textContent = '🔇';
  render();
})();
