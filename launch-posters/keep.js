// The launch posters: tap one and it is washed in the paper, with a key on
// it that saves it as a PNG. Only one is offered at a time, and a tap anywhere else, or Escape,
// puts the key away.
(function () {
  var wall = document.querySelector('.wall');
  if (!wall) return;

  var key = document.createElement('button');
  key.type = 'button';
  key.className = 'save';
  key.innerHTML = '<svg viewBox="0 0 14 16" aria-hidden="true"><rect x="6" y="0" width="2" height="10"/><rect x="2" y="6" width="2" height="2"/><rect x="4" y="8" width="2" height="2"/><rect x="8" y="8" width="2" height="2"/><rect x="10" y="6" width="2" height="2"/><rect x="0" y="14" width="14" height="2"/></svg><span>Download</span>';
  var label = key.querySelector('span');
  var on = null, busy = false;

  function offer(bill) {
    on = bill;
    bill.classList.add('open');
    bill.appendChild(key);
    label.textContent = 'Download';
    var pick = bill.querySelector('.pick');
    key.setAttribute('aria-label', 'Download this poster');
    pick.setAttribute('aria-expanded', 'true');
  }
  function putAway() {
    if (!on) return;
    on.classList.remove('open');
    on.querySelector('.pick').setAttribute('aria-expanded', 'false');
    if (key.parentNode) key.parentNode.removeChild(key);
    on = null;
  }

  wall.addEventListener('click', function (e) {
    var pick = e.target.closest('.pick');
    if (!pick) return;
    var bill = pick.parentNode;
    if (on === bill) { putAway(); return; }
    putAway();
    offer(bill);
    key.focus({ preventScroll: true });
  });

  document.addEventListener('click', function (e) {
    if (on && !on.contains(e.target)) putAway();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && on) { var pick = on.querySelector('.pick'); putAway(); pick.focus(); }
  });

  // The picture on the page is drawn into a canvas at its full size and
  // handed over as a PNG, named for the poster.
  key.addEventListener('click', function (e) {
    e.stopPropagation();
    if (busy || !on) return;
    var pick = on.querySelector('.pick');
    var img = pick.querySelector('img');
    var name = 'infomercial-' + pick.getAttribute('data-name') + '.png';
    busy = true;
    var full = new Image();
    full.onload = function () {
      var c = document.createElement('canvas');
      c.width = full.naturalWidth;
      c.height = full.naturalHeight;
      c.getContext('2d').drawImage(full, 0, 0);
      c.toBlob(function (blob) {
        busy = false;
        if (!blob) { label.textContent = 'Try again'; return; }
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        putAway();
      }, 'image/png');
    };
    full.onerror = function () { busy = false; label.textContent = 'Try again'; };
    full.src = img.currentSrc || img.src;
  });

  wall.querySelectorAll('.pick').forEach(function (p) {
    p.setAttribute('aria-expanded', 'false');
    p.setAttribute('aria-haspopup', 'true');
  });
})();
