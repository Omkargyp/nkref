// Bakes the live page into a static, Figma-import-safe HTML file and POSTs it to the local server.
// Usage in the browser console on http://localhost:8765/ at a 1440px-wide viewport:
//   await bakeFigma('figma-import.html')                      -> full landing page frame
//   await bakeFigma('figma-sheet.html', 'NKR-DC-301')         -> 1440x900 frame with the product sheet open
window.bakeFigma = async function (name, openCode) {
  if (openCode) { openSheet(openCode); await new Promise(r => setTimeout(r, 600)); }
  await document.fonts.ready;

  // 1. inline <use> icons so importers don't lose them
  document.querySelectorAll('svg use').forEach(u => {
    const sym = document.querySelector(u.getAttribute('href'));
    const svg = u.closest('svg');
    svg.setAttribute('viewBox', sym.getAttribute('viewBox'));
    svg.innerHTML = sym.innerHTML;
  });
  document.querySelector('svg symbol')?.closest('svg')?.remove();

  // 2. form fields -> fixed-size divs that look identical
  for (const f of [...document.querySelectorAll('input,textarea,select')]) {
    const cs = getComputedStyle(f), r = f.getBoundingClientRect();
    const isSel = f.tagName === 'SELECT', isPh = !isSel && !f.value;
    const d = document.createElement('div');
    const props = ['box-sizing','padding-top','padding-right','padding-bottom','padding-left','border-top','border-right','border-bottom','border-left','border-radius','background-color','font-family','font-size','font-weight','line-height','flex-grow','flex-shrink','margin-top','margin-right','margin-bottom','margin-left'];
    d.style.cssText = props.map(p => p + ':' + cs.getPropertyValue(p)).join(';') + `;width:${r.width}px;height:${r.height}px;display:flex;align-items:${f.tagName === 'TEXTAREA' ? 'flex-start' : 'center'};justify-content:space-between;overflow:hidden;white-space:nowrap;color:${isPh ? '#86857F' : cs.color}`;
    d.innerHTML = '<span></span>' + (isSel ? '<svg width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="#4F4F4C" stroke-width="1.4" fill="none"/></svg>' : '');
    d.firstChild.textContent = isSel ? f.options[f.selectedIndex].text : (f.value || f.placeholder || '');
    f.replaceWith(d);
  }
  document.querySelectorAll('form').forEach(f => { const d = document.createElement('div'); d.className = f.className; d.id = f.id; d.innerHTML = f.innerHTML; f.replaceWith(d); });

  // 3. pseudo-element bullets -> real elements
  document.querySelectorAll('.hero li').forEach(li => li.insertAdjacentHTML('afterbegin', '<span class="dash"></span>'));

  // 4. strip scripts, mobile bar, and (for the page frame) the closed sheet
  document.querySelectorAll('script').forEach(s => s.remove());
  document.querySelector('.mbar')?.remove();
  if (!openCode) { document.getElementById('sheet')?.remove(); document.getElementById('scrim')?.remove(); }
  document.querySelectorAll('img').forEach(i => i.removeAttribute('loading'));

  // 5. CSS: drop responsive rules, freeze to a 1440 frame, no sticky/fixed/transforms/pseudos
  const st = document.querySelector('style');
  let css = st.textContent; css = css.slice(0, css.indexOf('@media (max-width:1080px)'));
  css += `
/* ===== Figma-safe overrides ===== */
body{width:1440px;min-width:1440px;margin:0;padding:0}
header{position:relative;top:auto}
*,*::before,*::after{transition:none!important;animation:none!important}
.hero li::before{content:none!important;display:none!important}
.dash{width:14px;height:1px;background:#121212;flex:none}
`;
  if (openCode) {
    const gal = document.querySelector('.sheet .gal');
    css += `
body{position:relative;overflow:hidden}
.scrim{position:absolute;left:0;top:0;width:1440px;height:100%;opacity:1}
.sheet{position:absolute;top:0;right:0;left:auto;bottom:auto;width:1040px;height:auto;min-height:900px;transform:none;overflow:visible}
.sheet .pane{overflow:visible;padding-bottom:0}
.sheet .gal{background:${gal.style.background}}
.sheet .foot{position:relative}
`;
    document.body.classList.remove('open'); // state is now expressed by the overrides above
    window.scrollTo(0, 0);  }
  st.textContent = css;
  if (openCode) { // frame height = full sheet height; the page behind is trimmed to match
    await new Promise(r => setTimeout(r, 100));
    const h = Math.max(900, Math.ceil(document.getElementById('sheet').getBoundingClientRect().height));
    // html gets its own overflow so body's overflow:hidden clips body instead of propagating to the viewport
    document.documentElement.style.cssText = `height:${h}px;overflow:hidden`;
    document.body.style.cssText = `height:${h}px;overflow:hidden`;
  }
  document.title = openCode ? 'NKR — Product sheet (Figma 1440x900)' : 'NKR — Landing page (Figma 1440)';
  await new Promise(r => setTimeout(r, 800));
  const html = '<!doctype html>\n' + document.documentElement.outerHTML;
  const res = await fetch('/upload?name=' + name, { method: 'POST', body: html });
  return { name, status: res.status, bytes: html.length };
};
