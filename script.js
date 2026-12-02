// Цветок и список направлений переключают одну и ту же панель
const tabs = [...document.querySelectorAll('[role=tab]')];
const panels = [...document.querySelectorAll('.panel')];
const petals = [...document.querySelectorAll('[data-petal]')];
function select(n, focus) {
  tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; });
  panels.forEach((p, i) => p.classList.toggle('on', i === n));
  petals.forEach((p, i) => p.classList.toggle('on', i === n));
  if (focus) tabs[n].focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(i));
  t.addEventListener('keydown', e => {
    const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select((to + tabs.length) % tabs.length, true);
  });
});
petals.forEach((p, i) => p.addEventListener('click', () => select(i)));
select(0);
