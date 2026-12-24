/* Runtime mínimo para abrir los artboards (.dc.html) como páginas web comunes.
   Cubre lo que usan estas páginas: {{huecos}}, <sc-for>, <sc-if>, eventos onX, ref y setState. */
(function () {
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, ONE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  const get = (sc, p) => { const [h, ...r] = p.split('.'); let v; for (let s = sc; s; s = s.up) if (h in s.v) { v = s.v[h]; break; } for (const k of r) v = v == null ? undefined : v[k]; return v; };
  const fill = (sc, t) => t.replace(HOLE, (_, p) => { const v = get(sc, p); return v == null || v === false ? '' : v; });
  const list = (nodes) => [...nodes].map(compile).filter(Boolean);
  // compile(nodo de plantilla) -> make() -> { nodes(), update(scope) }
  function compile(t) {
    if (t.nodeType === 3) {
      const src = t.nodeValue, dyn = src.includes('{{');
      return () => { const n = document.createTextNode(dyn ? '' : src); return { nodes: () => [n], update(sc) { if (dyn) { const v = fill(sc, src); if (n.nodeValue !== v) n.nodeValue = v; } } }; };
    }
    if (t.nodeType !== 1) return null;
    const tag = t.localName;
    if (tag === 'sc-for' || tag === 'sc-if') {
      const kids = list(t.childNodes), path = (t.getAttribute('list') || t.getAttribute('value') || '').replace(ONE, '$1'), as = t.getAttribute('as') || 'item';
      const root = t.firstElementChild, key = root && root.getAttribute('key'), group = () => kids.map((m) => m());
      return () => {
        const end = document.createComment(''); let live = new Map();
        return {
          nodes: () => [...[...live.values()].flatMap((g) => g.flatMap((x) => x.nodes())), end],
          update(sc) {
            const v = get(sc, path), items = tag === 'sc-if' ? (v ? [null] : []) : v || [], next = new Map();
            items.forEach((it, i) => {
              const s = tag === 'sc-if' ? sc : { up: sc, v: { [as]: it, $index: i } }; let k = key ? fill(s, key) : i; if (next.has(k)) k = k + '#' + i;
              const g = live.get(k) || group(); next.set(k, g); g.forEach((x) => x.update(s));
            });
            live.forEach((g, k) => { if (!next.has(k)) g.forEach((x) => x.nodes().forEach((n) => n.remove())); });
            live = next;
            if (end.parentNode) { let at = end; [...live.values()].flatMap((g) => g.flatMap((x) => x.nodes())).reverse().forEach((n) => { if (n.nextSibling !== at) end.parentNode.insertBefore(n, at); at = n; }); }
          }
        };
      };
    }
    const fixed = t.cloneNode(false), dyn = [];
    [...t.attributes].forEach((a) => { if (a.name === 'key') return fixed.removeAttribute('key'); if (a.value.includes('{{')) { dyn.push([a.name, a.value]); fixed.removeAttribute(a.name); } });
    const kids = list(t.childNodes);
    return () => {
      const n = fixed.cloneNode(false), ch = kids.map((m) => m()), was = {}; ch.forEach((c) => n.append(...c.nodes()));
      return {
        nodes: () => [n],
        update(sc) {
          for (const [name, src] of dyn) {
            const one = src.match(ONE);
            if (one && /^on/.test(name)) { n[name.toLowerCase()] = get(sc, one[1]) || null; continue; }
            if (name === 'ref') { if (!was.ref) { was.ref = 1; const r = get(sc, one[1]); typeof r === 'function' ? r(n) : r && (r.current = n); } continue; }
            const v = fill(sc, src); if (was[name] !== v) { was[name] = v; n.setAttribute(name, v); }
          }
          ch.forEach((c) => c.update(sc));
        }
      };
    };
  }
  window.DCLogic = class {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p) { Object.assign(this.state = { ...this.state }, typeof p === 'function' ? p(this.state) : p); this.forceUpdate(); }
    forceUpdate() { if (this._q || !this._paint) return; this._q = true; queueMicrotask(() => { this._q = false; this._paint(); }); }
  };
  window.mountDC = (Component) => {
    const tpl = document.getElementById('dc'), c = new Component({}), parts = list(tpl.content.childNodes).map((m) => m());
    c._paint = () => { const sc = { v: c.renderVals ? c.renderVals() : {} }; parts.forEach((p) => p.update(sc)); };
    const box = document.createElement('div'); box.id = 'app'; parts.forEach((p) => box.append(...p.nodes())); tpl.replaceWith(box);
    c._paint(); if (c.componentDidMount) c.componentDidMount();
  };
})();
