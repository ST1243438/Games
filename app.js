const games = window.GAMES || [];
const grid = document.querySelector('#grid');
const search = document.querySelector('#search');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const randomBtn = document.querySelector('#randomBtn');

function render(query='') {
  const q = query.trim().toLowerCase();
  const shown = games.filter(g => `${g.title} ${g.category}`.toLowerCase().includes(q));
  count.textContent = `${shown.length} game${shown.length === 1 ? '' : 's'}`;
  empty.hidden = shown.length !== 0;
  grid.innerHTML = shown.map(g => `
    <a class="card" href="${g.url}">
      <div class="thumb">${g.emoji || '🎮'}</div>
      <div class="card-body">
        <h3>${g.title}</h3>
        <p>${g.category || 'Game'}</p>
      </div>
    </a>`).join('');
}
search.addEventListener('input', e => render(e.target.value));
randomBtn.addEventListener('click', () => {
  if (!games.length) return;
  location.href = games[Math.floor(Math.random()*games.length)].url;
});
render();
