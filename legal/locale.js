// Old app versions link to the root. Explicit language URLs always win.
(() => {
  const links = [...document.querySelectorAll('details a[hreflang]')];
  function language(tag) {
    const code = (tag || '').replaceAll('_', '-').toLowerCase();
    if (/^zh($|-)/.test(code)) {
      if (code.includes('hans')) return 'zh-Hans';
      return /-(hant|tw|hk|mo)(-|$)/.test(code) ? 'zh-Hant' : 'zh-Hans';
    }
    const id = code.split('-')[0];
    return links.find(a => a.hreflang === id)?.hreflang;
  }
  if (document.documentElement.hasAttribute('data-auto')) {
    let saved;
    try { saved = localStorage.getItem('site-language'); } catch {}
    const chosen = language(new URLSearchParams(location.search).get('lang')) ||
      language(saved) || (navigator.languages || [navigator.language]).map(language).find(Boolean);
    if (chosen && chosen !== 'en') location.replace(links.find(a => a.hreflang === chosen).href + location.hash);
  }
  for (const a of links) a.addEventListener('click', () => {
    try { localStorage.setItem('site-language', a.hreflang); } catch {}
  });
  const menu = document.querySelector('details');
  document.addEventListener('click', event => { if (!menu.contains(event.target)) menu.open = false; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
