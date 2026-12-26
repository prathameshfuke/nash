const hands = document.getElementById('hands'), nashHTML = hands.innerHTML;
const same = '<li class="c1">Redis cache plus stale-while-revalidate</li>'.repeat(5);
document.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.seg button').forEach((o) => o.setAttribute('aria-pressed', o === b));
  const nash = b.dataset.mode === 'nash';
  hands.innerHTML = nash ? nashHTML : same;
  document.getElementById('tally').textContent = nash ? '5 of 5' : '1 of 5';
}));
const conf = document.getElementById('conf');
const fmt = (n) => String(Math.round(n * 100) / 100);
function pay() {
  const s = +document.querySelector('[name=sev]:checked').value, c = conf.value / 100;
  document.getElementById('confOut').textContent = conf.value + '%';
  document.getElementById('win').textContent = '+' + fmt(s * c);
  document.getElementById('lose').textContent = '−' + fmt(2 * s * c);
}
document.querySelector('.bounty').addEventListener('input', pay); pay();
document.querySelectorAll('.copy').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.previousElementSibling.textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Press Cmd C'; getSelection().selectAllChildren(b.previousElementSibling); }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
}));
