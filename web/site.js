(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const isGate = !!$('.gate');
  const storageKey = 'projectgeck.site.language';
  const locale = new URLSearchParams(location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const supported = lang => Object.hasOwn(languages, lang);
  const initial = supported(locale) ? locale : supported(saved) ? saved : 'cs';
  const text = (base, key) => key.split('.').reduce((value,k) => value[k], base);
  let t;
  function setLanguage(lang) {
    t = languages[lang];
    document.documentElement.lang = lang;
    document.title = 'Project G.E.C.K.' + (isGate ? ' – ' + t.lockTitle : '');
    $('meta[name=description]').content = isGate ? t.lockBody : t.lead;
    all('[data-text]').forEach(node => node.textContent = text(t, node.dataset.text));
    all('[data-name]').forEach(node => node.setAttribute('aria-label', text(t, node.dataset.name)));
    all('[data-lang]').forEach(node => node.setAttribute('aria-pressed', node.dataset.lang === lang));
    const query = lang === 'cs' ? '' : '?lang=' + lang;
    all('a[href^="./"]').forEach(node => {
      if (!node.dataset.path) node.dataset.path = node.getAttribute('href');
      const [path, anchor] = node.dataset.path.split('#');
      node.setAttribute('href', path + query + (anchor ? '#' + anchor : ''));
    });
    if (!isGate) {
      $('#play').title = t.lockTitle;
      soundState();
    }
  }
  all('[data-lang]').forEach(link => link.addEventListener('click', () => {
    const lang = link.dataset.lang;
    setLanguage(lang);
    try { localStorage.setItem(storageKey, lang); } catch {}
    try {
      const current = new URL(location.href);
      current.searchParams.set('lang', lang);
      history.replaceState(null, '', current);
    } catch {}
  }));
  function soundState(){
    const btn = $('#sound');
    const active = !$('#audio').paused;
    btn.setAttribute('aria-pressed', active);
    btn.title = t.sound[Number(active)];
    btn.setAttribute('aria-label', btn.title);
  }
  setLanguage(initial);
  if (isGate) return;
  const audio = $('#audio');
  audio.volume = 0.4;
  audio.addEventListener('play', soundState);
  audio.addEventListener('pause', soundState);
  $('#sound').addEventListener('click', async () => {
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); }
    catch { soundState(); $('#sound [data-text]').textContent = t.sound[2]; }
  });
  const menu = $('#menu'), nav = $('#nav'), links = all('nav a');
  function openMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  }
  menu.addEventListener('click', () => openMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) openMenu(false); });
  function section() {
    const limit = $('header').offsetHeight + innerHeight * 0.23;
    let active = links.findLast(link => $(link.hash).getBoundingClientRect().top <= limit) || links[0];
    if (innerHeight + scrollY > document.documentElement.scrollHeight - 3) active = links.at(-1);
    links.forEach(a => a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll', section, {passive:true});
  window.addEventListener('resize', section);
  window.addEventListener('pageshow', () => {
    section();
    let value;
    try { value = localStorage.getItem(storageKey); } catch {}
    if (supported(value) && !new URLSearchParams(location.search).has('lang')) setLanguage(value);
  });
  section();
  const dialog = $('dialog');
  let mode, index, touch;
  function show(next) {
    const list = t[mode];
    index = (next + list.length) % list.length;
    const isShot = mode === 'gallery';
    dialog.classList.toggle('lightbox', isShot);
    const media = document.createElement(isShot ? 'img' : 'div');
    if (isShot) {
      media.alt = list[index];
      media.src = 'web/shot'+index+'.webp';
    } else {
      media.className = 'art a'+index;
    }
    $('#media').replaceChildren(media);
    $('#modalTitle').textContent = isShot ? list[index] : list[index][0];
    $('#counter').textContent = (index + 1) + ' / ' + list.length;
    $('#details').replaceChildren();
    if (!isShot) for (const paragraph of list[index].slice(2)) {
      const p = document.createElement('p');
      p.textContent = paragraph;
      $('#details').append(p);
    }
    dialog.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
  }
  all('.card').forEach((el,i) => el.addEventListener('click', () => { mode = 'features'; show(i); }));
  all('.shot, #preview').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    mode = 'gallery';
    show(Number(el.dataset.shot || 0));
  }));
  $('#prev').onclick = () => show(index - 1);
  $('#next').onclick = () => show(index + 1);
  $('#close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { openMenu(false); menu.focus(); }
    if (!dialog.open) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
  dialog.addEventListener('touchend', e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX;
    const dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > Math.max(55, Math.abs(dy)*2)) show(index + (dx > 0 ? -1 : 1));
    touch = null;
  }, {passive:true});
})();
