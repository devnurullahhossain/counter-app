let count = 0;
let saved = null;

function updateDisplay() {
  const el = document.getElementById('count');
  el.textContent = count;
  el.className = 'text-8xl font-bold leading-none my-4 transition-colors duration-200';
  if (count > 0) el.classList.add('text-emerald-500');
  else if (count < 0) el.classList.add('text-red-500');
  else el.classList.add('text-gray-800');
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 150);
}

function change(n) {
  count += n;
  updateDisplay();
}

function resetCount() {
  count = 0;
  updateDisplay();
  showBadge('Reset করা হয়েছে');
}

function saveCount() {
  saved = count;
  showBadge('Saved: ' + saved);
}

function loadCount() {
  if (saved === null) {
    showBadge('কিছু save করা নেই!');
    return;
  }
  count = saved;
  updateDisplay();
  showBadge('Loaded: ' + saved);
}
function showBadge(msg) {
  const b = document.getElementById('badge');
  b.textContent = msg;
  setTimeout(() => (b.textContent = ''), 2000);
}
