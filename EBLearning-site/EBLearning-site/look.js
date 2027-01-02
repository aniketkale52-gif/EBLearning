// Settings that follow the learner to every screen: warm Reading colour, and animations off. Loaded first in <head>, so nothing flashes.
(function () {
  var root = document.documentElement.dataset, media = window.matchMedia.bind(window), get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  function set(k, v) { root[k] = v; try { localStorage.setItem('eb-' + k, v); } catch (e) {} }
  root.screen = get('eb-screen') === 'reading' ? 'reading' : 'light';
  root.motion = get('eb-motion') === 'off' ? 'off' : 'on';
  window.look = { set: set, phoneStill: media('(prefers-reduced-motion: reduce)').matches };
  // Riya and the other scripts already ask the device this question; the switch answers it too.
  window.matchMedia = function (q) { return media(root.motion === 'off' && /prefers-reduced-motion:\s*reduce/.test(q) ? 'all' : q); };
  var css = document.createElement('style');
  css.textContent =
    // A plain see-through layer, no blend mode: blending the whole screen is slow on cheap phones. Popups made with <dialog> sit above it, so they get their own.
    'html[data-screen=reading]::after,html[data-screen=reading] dialog:modal::after{content:"";position:fixed;inset:0;z-index:2147483647;background:rgba(255,186,73,.17);pointer-events:none}' +
    '@media print{html::after{display:none}}' +
    'html[data-motion=off] *,html[data-motion=off] ::before,html[data-motion=off] ::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}';
  document.head.appendChild(css);
})();
