(() => {
/* Tasks: edit this list to add or rename tasks. Clips live in media/tasks/<key>_<fr3|mano>.mp4 */
const TASKS = [
  ['mug',   'Rack Mug',    'Put the mug in the dish rack.'],
  ['pan',   'Move Pan',    'Move the pan onto the stove.'],
  ['stack', 'Stack Cubes', 'Stack the three cubes.'],
  ['drill', 'Lift Drill',  'Lift the drill to the target.'],
];
const KINDS = [['fr3', 'Robot (FR3)'], ['mano', 'Human hand (MANO)']];

const h = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstChild; };
const wrap = document.getElementById('taskCards');
TASKS.forEach(([k, name, desc]) => {
  const card = h(`<article class="task">
    <div class="task-head"><h3>${name}</h3>
      <div class="pills light" role="tablist" aria-label="${name} demonstrations">
        ${KINDS.map(([kk, lab], i) => `<button role="tab" aria-selected="${i === 0}" data-kind="${kk}">${lab}</button>`).join('')}
      </div></div>
    <p>${desc}</p>
    <div class="frame"><video muted loop playsinline preload="none" poster="media/tasks/${k}_fr3.jpg" data-src="media/tasks/${k}_fr3.mp4" aria-label="${name}, robot demonstration"></video></div>
  </article>`);
  const v = card.querySelector('video');
  card.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    card.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b));
    const kind = b.dataset.kind;
    v.poster = `media/tasks/${k}_${kind}.jpg`;
    v.dataset.src = `media/tasks/${k}_${kind}.mp4`;
    v.src = v.dataset.src; v.play().catch(() => {});
    v.setAttribute('aria-label', `${name}, ${kind === 'fr3' ? 'robot' : 'human hand'} demonstration`);
  }));
  wrap.appendChild(card);
});

/* teaser: one tap to hear the music from the start */
const tv = document.querySelector('video.teaser'), sb = document.querySelector('.sound-on');
if (tv && sb) {
  sb.addEventListener('click', () => {
    if (!tv.getAttribute('src')) tv.src = tv.dataset.src;
    tv.muted = false; tv.currentTime = 0; tv.play().catch(() => {});
  });
  tv.addEventListener('volumechange', () => { sb.hidden = !tv.muted; });
}

/* load and play videos only while they are on screen */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (v.dataset.src && !v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); }
    else if (!v.paused) v.pause();
  }), { rootMargin: '0px', threshold: 0.15 });
  document.querySelectorAll('video[data-src]').forEach(v => io.observe(v));
} else {
  document.querySelectorAll('video[data-src]').forEach(v => { v.src = v.dataset.src; });
}
document.querySelectorAll('[data-todo]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
})();
