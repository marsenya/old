/* Старый добрый JavaScript: работает и в древних браузерах. */
function el(id) { return document.getElementById ? document.getElementById(id) : null; }

function toggleMenu() {
  var m = el('menu');
  if (m) { m.style.display = (m.style.display == 'block') ? 'none' : 'block'; }
  return false;
}

var openedWin = null;
function closeWin() {
  if (openedWin) { openedWin.style.display = 'none'; openedWin = null; }
  return false;
}
function openWin(id) {
  var box = el(id);
  if (!box) { return true; }
  closeWin();
  var d = document.documentElement, b = document.body;
  var cw = (d && d.clientWidth) || b.clientWidth;
  var top = (d && d.scrollTop) || b.scrollTop || 0;
  var width = cw > 460 ? 440 : cw - 20;
  box.style.width = width + 'px';
  box.style.left = Math.max(0, Math.floor((cw - width) / 2) - 3) + 'px';
  box.style.top = (top + 40) + 'px';
  box.style.display = 'block';
  openedWin = box;
  return false;
}
document.onkeydown = function (e) {
  e = e || window.event;
  if (e.keyCode == 27) { closeWin(); }
};

var cur = 0;
function showCard(step) {
  var i, n = 0;
  while (el('card' + n)) { n++; }
  if (!n) { return false; }
  cur = (cur + step + n) % n;
  for (i = 0; i < n; i++) { el('card' + i).style.display = (i == cur) ? 'block' : 'none'; }
  el('counter').innerHTML = (cur + 1) + ' / ' + n;
  return false;
}
