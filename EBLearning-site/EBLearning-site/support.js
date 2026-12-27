// Local stand-in for the canvas runtime, only to look at page 4 artboards.
document.write('<script src="https://unpkg.com/react@18/umd/react.production.min.js"></scr' + 'ipt><script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></scr' + 'ipt>');
window.DCLogic = class {};
document.addEventListener('DOMContentLoaded', () => {
  const src = document.querySelector('script[data-dc-script]').textContent;
  const vals = new Function(src + '; return new Component().renderVals();')();
  const camel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  const styleObj = s => Object.fromEntries(s.split(';').filter(x => x.includes(':')).map(x => { const [k, ...v] = x.split(':'); return [camel(k.trim()), v.join(':').trim()]; }));
  const props = el => { const o = {}; for (const a of el.attributes) { if (a.name === 'component-from-global-scope') continue; const m = a.value.match(/^\{\{\s*([\s\S]*?)\s*\}\}$/); o[a.name === 'style' ? 'style' : camel(a.name)] = a.name === 'style' ? styleObj(a.value) : m ? new Function(...Object.keys(vals), 'return (' + m[1] + ')')(...Object.values(vals)) : a.value; } return o; };
  const comp = el => window.EduBridge[el.getAttribute('component-from-global-scope').split('.')[1]];
  const root = document.querySelector('x-dc');
  root.querySelector('helmet') && document.head.append(...root.querySelector('helmet').children);
  // {{ name }} in plain text and in plain elements' attributes (x-import attributes are props, handled below)
  const fill = t => t.replace(/\{\{\s*(\w+)\s*\}\}/g, (all, k) => k in vals ? vals[k] : all);
  for (const el of root.querySelectorAll('*')) {
    if (el.localName !== 'x-import') for (const at of el.attributes) if (at.value.includes('{{')) at.value = fill(at.value);
    for (const n of el.childNodes) if (n.nodeType === 3 && n.data.includes('{{')) n.data = fill(n.data);
  }
  // leaves first (everything but Screen), then Screen with the rendered DOM moved inside
  const all = [...root.querySelectorAll('x-import')].reverse();
  for (const el of all) {
    const C = comp(el), p = props(el), isScreen = C === window.EduBridge.Screen;
    const host = document.createElement('span'); host.style.display = 'contents';
    const kids = [...el.childNodes];
    el.replaceWith(host);
    ReactDOM.flushSync(() => ReactDOM.createRoot(host).render(React.createElement(C, p, (isScreen || kids.some(k => k.nodeType === 1)) ? null : (el.textContent || undefined))));
    if (kids.some(k => k.nodeType === 1)) (host.querySelector('.eb-frame-body') || host.firstElementChild).append(...kids);
  }
});
