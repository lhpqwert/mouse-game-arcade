(function () {
  const grid = document.querySelector('#gameGrid');
  const filters = document.querySelector('#filters');
  const search = document.querySelector('#gameSearch');
  const empty = document.querySelector('#emptyState');
  const progress = JSON.parse(localStorage.getItem('englishArcadeProgress') || '{}');
  let activeCategory = 'All';

  const categories = ['All', ...new Set(GAMES.map(game => game.category))];
  categories.forEach(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = category === 'All' ? 'filter active' : 'filter';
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
    const visible = GAMES.filter(game => (activeCategory === 'All' || game.category === activeCategory) &&
      `${game.title} ${game.category} ${game.description}`.toLowerCase().includes(query));
    grid.replaceChildren(...visible.map(game => {
      const card = document.createElement('a');
      const done = progress[game.slug]?.completed;
      card.className = `game-card${done ? ' completed' : ''}`;
      card.href = `games/${game.slug}/`;
      card.style.setProperty('--accent', game.color);
      card.innerHTML = `<div class="card-top"><span class="card-number">${String(game.id).padStart(2, '0')}</span><span class="completion-mark">${done ? '✓' : '5 levels'}</span></div><div class="card-icon" aria-hidden="true">${game.icon}</div><span class="card-category">${game.category}</span><h3>${game.title}</h3><p>${game.description}</p><div class="card-action"><span>Play now</span><b>›</b></div>`;
      return card;
    }));
    empty.hidden = visible.length > 0;
  }

  search.addEventListener('input', render);
  document.querySelector('#surpriseButton').addEventListener('click', () => {
    const unfinished = GAMES.filter(game => !progress[game.slug]?.completed);
    const pool = unfinished.length ? unfinished : GAMES;
    const game = pool[Math.floor(Math.random() * pool.length)];
    location.href = `games/${game.slug}/`;
  });

  const completeCount = Object.values(progress).filter(item => item.completed).length;
  document.querySelector('#progressSummary').textContent = `${completeCount} of 60 games completed`;
  const soundButton = document.querySelector('#soundToggle');
  soundButton.addEventListener('click', () => {
    const muted = localStorage.getItem('englishArcadeMuted') === '1';
    localStorage.setItem('englishArcadeMuted', muted ? '0' : '1');
    soundButton.textContent = muted ? '♪' : '×';
    soundButton.title = muted ? 'Sound on' : 'Sound off';
  });
  if (localStorage.getItem('englishArcadeMuted') === '1') soundButton.textContent = '×';
  render();
})();
