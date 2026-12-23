/* Welcome page: content comes from site/welcome, edited in the admin panel. */
(() => {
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
    if (w.color) el.querySelectorAll('.wl-body, .wl-body *').forEach(n => (n.style.color = w.color));
    el.querySelector('button').onclick = () => { el.remove(); document.body.classList.remove('wl-open'); };
  }

  render({});
  db.ref('site/welcome').get().then(s => { if (s.exists() && el.isConnected) render(s.val()); }).catch(e => console.warn('welcome:', e.message));
})();
