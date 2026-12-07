(function (m, e, t, r, i, k, a) {
  m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
  m[i].l = 1 * new Date();
  for (var j = 0; j < e.scripts.length; j += 1) {
    if (e.scripts[j].src === r) return;
  }
  k = e.createElement(t);
  a = e.getElementsByTagName(t)[0];
  k.async = true;
  k.src = r;
  a.parentNode.insertBefore(k, a);
})(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=111508227', 'ym');

ym(111508227, 'init', {
  ssr: true,
  webvisor: true,
  clickmap: true,
  ecommerce: 'dataLayer',
  referrer: document.referrer,
  url: location.href,
  accurateTrackBounce: true,
  trackLinks: true
});


/* Preserve campaign attribution for Cal.com bookings within the current tab.
   No personal form data, click identifiers or search terms are forwarded. */
(function () {
  var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  var storageKey = 'ak-booking-campaign-v1';
  var incoming = new URLSearchParams(window.location.search);
  var tags = {};
  function valid(value) {
    return typeof value === 'string' && /^[a-zA-Z0-9_.~:-]{1,100}$/.test(value);
  }
  try {
    if (keys.some(function (key) { return incoming.has(key); })) {
      keys.forEach(function (key) {
        var value = incoming.get(key);
        if (valid(value)) tags[key] = value;
      });
      sessionStorage.setItem(storageKey, JSON.stringify(tags));
    } else {
      var saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
      keys.forEach(function (key) {
        if (valid(saved[key])) tags[key] = saved[key];
      });
    }
  } catch (_) { /* Booking stays available if storage is unavailable. */ }
  if (!Object.keys(tags).length) return;
  function decorate() {
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      var original = anchor.getAttribute('href');
      try {
        var target = new URL(original, window.location.origin);
        if (target.protocol !== 'https:' || target.hostname !== 'cal.com' ||
            target.pathname.replace(/\/$/, '') !== '/kravtsovav/30') return;
        keys.forEach(function (key) {
          if (tags[key] && !target.searchParams.has(key)) target.searchParams.set(key, tags[key]);
        });
        anchor.setAttribute('href', target.toString());
      } catch (_) { /* Leave unrelated links unchanged. */ }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', decorate, { once: true });
  else decorate();
})();

/* A click is a funnel microconversion, not a completed booking. */
document.addEventListener('click', function (event) {
  var anchor = event.target && event.target.closest && event.target.closest('a[href]');
  if (!anchor) return;
  try {
    var target = new URL(anchor.getAttribute('href'), window.location.origin);
    if (target.protocol === 'https:' && target.hostname === 'cal.com' &&
        target.pathname.replace(/\/$/, '') === '/kravtsovav/30') {
      ym(111508227, 'reachGoal', 'cal_booking_click');
    }
  } catch (_) { /* Never interfere with navigation. */ }
}, true);
