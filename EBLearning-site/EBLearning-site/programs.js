// Programs page: ?view=overview|all|progress|done picks the sections, the flow picks Day 0 or Day 4 data (p6.css hides the rest).
(function () {
  var q = new URLSearchParams(location.search), view = q.get('view'), flow = q.get('flow') || 'new';
  if (['all', 'progress', 'done'].indexOf(view) < 0) view = 'overview';
  window.programsView = view;
  document.documentElement.dataset.programs = view;
  document.documentElement.dataset.day = /^(new|ready|tested|day0)$/.test(flow) ? 'day0' : 'day4';
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.p6-views a').forEach(function (a) {
      a.href = 'p6-p1?view=' + a.dataset.view + '&flow=' + flow;
      if (a.dataset.view === view) a.setAttribute('aria-current', 'page');
    });
  });
})();
