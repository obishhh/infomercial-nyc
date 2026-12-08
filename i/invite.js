// An invitation's page. The code is in the address (?c=), eight of the
// app's letters. One step at a time: the first copies the whole link, so
// setup's Paste invite has it, and moves on to the second, which goes to the
// App Store, copying it again on the way in case the first was skipped.
// Somebody who has the app already opens it with the code.
(function () {
  var code = (new URLSearchParams(location.search).get('c') || '').toLowerCase();
  var $ = function (id) { return document.getElementById(id); };
  if (!/^[2-9a-hjkmnp-z]{8}$/.test(code)) {
    // No invitation in it: the page is only the way to the app.
    $('steps').hidden = true;
    $('getonly').hidden = false;
    return;
  }
  var link = 'https://infomercial.nyc/i?c=' + code;
  $('open').href = 'infomercial://i?c=' + code;
  $('have').hidden = false;

  var one = $('one'), two = $('two'), button = $('copy'), get = $('get');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function copy() {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return Promise.reject();
    return navigator.clipboard.writeText(link);
  }

  // The first step goes off to the left and the second comes in, or, with
  // motion turned down, is simply there.
  function next() {
    if (!two.hidden) return;
    two.hidden = false;
    if (still) { one.hidden = true; get.focus({ preventScroll: true }); return; }
    one.classList.add('goes');
    two.classList.add('comes');
    one.addEventListener('animationend', function () {
      one.hidden = true;
      one.classList.remove('goes');
    }, { once: true });
    two.addEventListener('animationend', function () {
      two.classList.remove('comes');
      get.focus({ preventScroll: true });
    }, { once: true });
  }

  button.addEventListener('click', function () {
    if (button.dataset.done) { next(); return; }
    copy().then(function () {
      // Said on the key for a moment, then on to the next step.
      button.textContent = 'Copied';
      button.classList.remove('loud');
      button.classList.add('plain');
      button.dataset.done = '1';
      setTimeout(next, 450);
    }, function () {
      // The browser would not let it be copied: say how, and let the key
      // move on once they have.
      $('copied').textContent = 'Couldn’t copy it here. Go back to your message, long press the link and choose Copy.';
      $('copied').hidden = false;
      button.textContent = 'Next';
      button.dataset.done = '1';
    });
  });

  get.addEventListener('click', function (event) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return;
    event.preventDefault();
    var go = function () { location.href = get.href; };
    copy().then(go, go);
  });
})();
