// draws straight arrows into an SVG overlay; coords in canvas px
function wires(list) {
  const c = document.getElementById('canvas');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'wires');
  svg.setAttribute('width', c.offsetWidth); svg.setAttribute('height', c.offsetHeight);
  svg.innerHTML = `<defs>
    <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#55627d"/></marker>
    <marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#2f5fd0"/></marker></defs>`;
  for (const w of list) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const pts = w.pts;
    p.setAttribute('d', 'M' + pts.map(q => q.join(',')).join(' L'));
    p.setAttribute('fill', 'none');
    const col = w.blue ? '#2f5fd0' : '#55627d';
    p.setAttribute('stroke', col); p.setAttribute('stroke-width', w.w || 2.6);
    if (w.dash) p.setAttribute('stroke-dasharray', '7 6');
    const m = w.blue ? 'url(#ahb)' : 'url(#ah)';
    if (w.end !== false) p.setAttribute('marker-end', m);
    if (w.both) p.setAttribute('marker-start', m);
    svg.appendChild(p);
  }
  svg.style.zIndex = 5; c.appendChild(svg);
}
