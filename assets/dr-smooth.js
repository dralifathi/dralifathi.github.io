/* منصات دكتور علي فتحي — سلاسة التنقل والرجوع (v73).
   Replaces the old dr-view-stack MutationObserver, which watched every
   style/class change in the whole document and called getComputedStyle on
   each one — on large pages that made opening and swipe-back stutter.
   This version only checks the handful of full-screen views, once per
   tap / popstate, inside requestAnimationFrame. */
(function () {
  'use strict';
  if (window.__drSmooth) return;
  window.__drSmooth = 1;

  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}

  var SEL = '[id$="View"],[id$="Host"],[id$="Modal"],[id$="Sheet"],#lessonOverlay,#reader'; /* v80: dropped generic .view/.sheet — fewer getComputedStyle calls per tap */
  var counter = 500;
  var seen = new WeakMap();
  var queued = false;

  function isFullView(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'aliSupportBtn' || el.id === 'aliSupportMenu' || el.id === 'drPtr' ||
        el.id === 'drUpdateToast' || el.id === 'drLockedModal') return false;
    if (el.style && el.style.display === 'none') return false;
    var s = getComputedStyle(el);
    return s.position === 'fixed' && s.display !== 'none' && s.visibility !== 'hidden' &&
      s.top === '0px' && s.bottom === '0px' && s.left === '0px' && s.right === '0px';
  }

  function check() {
    queued = false;
    var views = document.querySelectorAll(SEL);
    for (var i = 0; i < views.length; i++) {
      var el = views[i], vis = isFullView(el), was = seen.get(el);
      if (vis && !was) { counter += 1; el.style.zIndex = String(counter); }
      seen.set(el, vis);
    }
  }

  function schedule() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(function () { requestAnimationFrame(check); });
    else setTimeout(check, 16);
  }

  /* One check after each tap (open) and each back step — never per mutation. */
  document.addEventListener('click', schedule, false);
  window.addEventListener('popstate', schedule);
  window.addEventListener('hashchange', schedule);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();

  /* Guard against double-taps: a second back tap within 450ms would skip
     two steps, and a second tap on the same opening card would push a
     duplicate history step that makes the next back feel stuck. */
  var lastBackAt = 0, lastOpenEl = null, lastOpenAt = 0;
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var back = t.closest('[data-back],[data-home-grade-back],[data-home-stage-back],#gamesBack,#allGamesBack,#sgBackGames,#backBtn,#catBack,#closeLesson,#gameExit');
    var now = Date.now();
    if (back) {
      if (now - lastBackAt < 450) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); return; }
      lastBackAt = now;
      return;
    }
    var open = t.closest('.card,.cat,.subject-card,.subj-square,[data-open],[data-open-lesson],[data-open-subject-lesson],[data-open-kids-item],[data-open-all-game],[data-open-stage-game],[data-open-home-stage],[data-unique],[data-cat],[data-stage]');
    if (open) {
      if (open === lastOpenEl && now - lastOpenAt < 350) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); return;
      }
      lastOpenEl = open; lastOpenAt = now;
    }
  }, true);

  /* Prefetch an internal platform page on first touch intent, so entering
     it feels instant even before the service worker has it cached. */
  var prefetched = {};
  function prefetch(a) {
    try {
      var href = a && a.getAttribute && a.getAttribute('href');
      if (!href || href.charAt(0) !== '/' || prefetched[href]) return;
      prefetched[href] = 1;
      var l = document.createElement('link');
      l.rel = 'prefetch'; l.href = href; l.as = 'document';
      document.head.appendChild(l);
    } catch (err) {}
  }
  document.addEventListener('pointerdown', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="/"]') : null;
    if (a) prefetch(a);
  }, { passive: true, capture: true });
})();
