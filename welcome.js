/* Welcome page: content comes from site/welcome, edited in the admin panel. */
(() => {
  /* styles live here so an old or missing welcome.css cannot break the page */
  const style = document.createElement('style');
  style.textContent = `body.wl-open{overflow:hidden}
#welcome{position:fixed;inset:0;z-index:100;overflow-y:auto;background:var(--bg);color:var(--text)}
.wl-body{max-width:1040px;margin:auto;padding:24px 20px 32px;line-height:1.9}
.wl-top{display:flex;flex-direction:column-reverse;gap:20px}
.wl-hero{display:grid;place-items:center;font-size:72px;color:var(--mint)}
.wl-hero img{max-width:100%;max-height:32vh;border-radius:18px}
@media(min-width:760px){
  .wl-top{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
  .wl-hero img{max-height:420px}
}
.wl-body h1{font-size:28px;line-height:1.5;margin:0 0 8px}
.wl-body h2{font-size:19px;margin:36px 0 14px}
.wl-text{color:var(--muted);white-space:pre-line}
.wl-slogans{list-style:none;padding:0;font-size:18px;font-weight:700}
.wl-slogans li{border-inline-start:4px solid var(--mint);padding-inline-start:14px;margin:14px 0}
.wl-docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:16px}
.wl-docs figure{margin:0;text-align:center}
.wl-docs img,.wl-docs i{display:grid;place-items:center;width:100%;aspect-ratio:1;object-fit:cover;border-radius:18px;background:var(--bg2);font-size:40px;font-style:normal;margin-bottom:8px}
.wl-docs small{display:block;color:var(--muted)}
#welcome blockquote{margin:0 0 22px;padding-bottom:18px;border-bottom:1px solid var(--line)}
#welcome blockquote p{font-size:17px;margin:0 0 10px}
#welcome blockquote footer{display:flex;align-items:center;gap:10px;margin:0;padding:0;border:0;color:var(--muted)}
#welcome footer img,#welcome footer i{width:40px;height:40px;border-radius:50%;object-fit:cover;display:grid;place-items:center;font-style:normal}
#welcome address{font-style:normal}
#welcome address a{display:block;width:fit-content;color:var(--mint);font-size:18px}
.wl-bar{position:sticky;bottom:0;padding:12px 20px;background:var(--bg);border-top:1px solid var(--line)}
.wl-bar .btn{display:block;width:100%;max-width:640px;margin:auto}
#welcome .wl-hero,#welcome .wl-hero img{position:static;width:auto;height:auto;margin:0;opacity:1;filter:none}
#welcome .wl-hero img{max-width:100%;max-height:32vh}
@media(min-width:760px){#welcome .wl-hero img{max-height:420px}}
#welcome .wl-top>div{position:static;margin:0;padding:0}
#welcome.wl-light{background:#fff;color:#10222e}
#welcome.wl-light .wl-bar{background:#fff}
`;
  document.head.append(style);
  /* dark text gets a white page, light text keeps the dark page */
  const isDark = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 120; };
  const el = document.createElement('div');
  el.id = 'welcome';
  document.body.append(el);
  document.body.classList.add('wl-open');
  const img = s => String(s || '').startsWith('data:image/') ? esc(s) : '';
  const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
  const face = d => img(d.photo) ? `<img src="${img(d.photo)}" alt="">` : '<i>⚕</i>';

  function render(w) {
    const docs = Object.values(w.doctors || {});
    const quotes = docs.filter(d => d.quote);
    const phones = lines(w.phones);
    el.innerHTML = `
    <div class="wl-body">
      <div class="wl-top"><div>
      <h1>${esc(w.title || 'بەخێربێیت بۆ نەخۆشخانە')}</h1>
      <p class="wl-text">${esc(w.text || 'تەندروستیت لای ئێمە لە پێشەوەیە.')}</p>
      <ul class="wl-slogans">${lines(w.slogans).map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      </div><div class="wl-hero">${img(w.image) ? `<img src="${img(w.image)}" alt="">` : '<span>✚</span>'}</div></div>
      ${docs.length ? `<h2>پزیشکەکانمان</h2><div class="wl-docs">${docs.map(d => `<figure>${face(d)}<figcaption><b>${esc(d.name)}</b><small>${esc(d.specialty)}</small></figcaption></figure>`).join('')}</div>` : ''}
      ${quotes.length ? `<h2>وتەی پزیشکەکان</h2>${quotes.map(d => `<blockquote><p>«${esc(d.quote)}»</p><footer>${face(d)}<span>${esc(d.name)}</span></footer></blockquote>`).join('')}` : ''}
      ${w.address || phones.length ? `<h2>پەیوەندیمان پێوە بکە</h2><address>${w.address ? `<p>${esc(w.address)}</p>` : ''}${phones.map(p => `<a dir="ltr" href="tel:${esc(p.replace(/[^\d+]/g, ''))}">${esc(p)}</a>`).join('')}</address>` : ''}
    </div>
    <div class="wl-bar"><button type="button" class="btn btn-primary full">چوونە ناو ئەپ</button></div>`;
    el.classList.toggle('wl-light', !!w.color && isDark(w.color));
    if (w.color) el.querySelectorAll('.wl-body, .wl-body *').forEach(n => (n.style.color = w.color));
    el.querySelector('button').onclick = () => { el.remove(); document.body.classList.remove('wl-open'); };
  }

  render({});
  db.ref('site/welcome').get().then(s => { if (s.exists() && el.isConnected) render(s.val()); }).catch(e => console.warn('welcome:', e.message));
})();
