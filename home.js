// The front page on an iPhone or iPad: the App Store badge fills from the
// left with Apple's black badge, and after about a second the App Store
// opens by itself. Anywhere else, or with scripts off, the page is only the
// page and the badge is a link like any other.
//
// Nobody is sent twice and nothing is kept about anybody: the page asks only
// how it was reached. It stays put for
//   - somebody who came from another page of the site (its own address in
//     the referrer, which the site's pages send only to the site),
//   - an address with ?stay in it (for a link that means the site itself),
//   - Back, Forward, a reload, or a page the browser kept and put back,
//   - a tab that has already been sent once (a mark on this tab's own
//     history entry, which goes with the tab),
//   - a page opened behind another tab.
// A touch, a key or a wheel anywhere but the badge in that second stops it,
// and so does the page going out of sight. The badge itself goes at once.
(function () {
  var badge = document.querySelector('.get a.badge');
  if (!badge) return;

  var agent = navigator.userAgent;
  var apple = /iPhone|iPod|iPad/.test(agent) ||
    (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1); // an iPad asks as a Mac
  if (!apple) return;

  if (/(^|[?&])stay(=|&|$)/.test(location.search.slice(1))) return;
  if (document.referrer) {
    try { if (new URL(document.referrer).origin === location.origin) return; } catch (e) {}
  }
  var how = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (how && how.type !== 'navigate') return;
  if (history.state && history.state.sent) return;
  if (document.visibilityState !== 'visible') return;

  var store = 'https://apps.apple.com/app/id6814215735';
  var timer = 0;
  var gone = false;
  var events = ['pointerdown', 'touchstart', 'keydown', 'wheel'];

  function listen(on) {
    var change = on ? 'addEventListener' : 'removeEventListener';
    events.forEach(function (name) {
      window[change](name, touched, { capture: true, passive: true });
    });
    document[change]('visibilitychange', hidden);
    window[change]('pagehide', stop);
  }

  // Stopped: the badge is white again, at once.
  function stop() {
    clearTimeout(timer);
    listen(false);
    badge.classList.remove('opening');
  }

  // The badge is left to its own link, as it is: changing it under a finger
  // is too often taken as a hover and the tap not followed.
  function touched(event) {
    if (badge.contains(event.target)) { clearTimeout(timer); listen(false); gone = true; return; }
    stop();
  }

  function hidden() { if (document.visibilityState !== 'visible') stop(); }

  // Marked before it starts, so this tab never sends anybody again, however
  // it comes back: from the App Store, by Back, or loaded afresh.
  history.replaceState({ sent: true }, '');
  badge.classList.add('opening');
  listen(true);
  timer = setTimeout(function () {
    listen(false);
    gone = true;
    location.href = store;
  }, 1000);

  // Back from the App Store, to a page still open or one the browser kept:
  // the badge at rest, and nothing more.
  function back() { if (gone && document.visibilityState === 'visible') badge.classList.remove('opening'); }
  document.addEventListener('visibilitychange', back);
  window.addEventListener('pageshow', back);
})();
