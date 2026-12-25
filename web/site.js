(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const all = sel => Array.from(document.querySelectorAll(sel));
  
  const storageKey = 'projectgeck.site.language';
  const paths = {cs:'/cz/', pl:'/pl/', en:'/en/'};
  const regions = {cs:'cs_CZ', pl:'pl_PL', en:'en_US'};
  const requested = new URLSearchParams(location.search).get('lang');
  const locale = requested === 'cz' ? 'cs' : requested === 'eng' ? 'en' : requested;
  const fromPath = () => Object.keys(paths).find(k => location.pathname.startsWith(paths[k]));
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const supported = lang => Object.hasOwn(languages, lang);
  const browserLanguage = (navigator.language || '').split('-')[0];
  const initial = supported(locale) ? locale : fromPath() || (supported(saved) ? saved : supported(browserLanguage) ? browserLanguage : 'cs');
  const text = (base, key) => key.split('.').reduce((value,k) => value[k], base);
  let t;
  function setLanguage(lang) {
    t = languages[lang];
    document.documentElement.lang = lang;
    document.title = 'Project G.E.C.K.';
    $('meta[name=description]').content = t.lead;
    all('[data-text]').forEach(node => node.textContent = text(t, node.dataset.text));
    all('[data-name]').forEach(node => node.setAttribute('aria-label', text(t, node.dataset.name)));
    all('[data-lang]').forEach(node => node.setAttribute('aria-current', node.dataset.lang === lang));
    all('[data-home]').forEach(node => { node.href = paths[lang] + node.hash; });
    {
      $('meta[property="og:description"]').content = t.lead;
      $('meta[property="og:locale"]').content = regions[lang];
      $('link[rel="canonical"]').href = $('meta[property="og:url"]').content = 'https://projectgeck.cz'+paths[lang];
      $('#play').title = t.lockTitle;
      soundState();
    }
  }
  all('[data-lang]').forEach(link => link.addEventListener('click', event => {
    if(event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const lang = link.dataset.lang;
    setLanguage(lang);
    try { localStorage.setItem(storageKey, lang); } catch {}
    try {
      const current = new URL(location.href);
      {
        current.pathname = paths[lang];
        current.searchParams.delete('lang');
      }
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

  const audio = $('#audio');
  audio.volume = 0.4;
  audio.addEventListener('play', soundState);
  audio.addEventListener('pause', soundState);
  $('#sound').addEventListener('click', async () => {
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); }
    catch { soundState(); $('#sound [data-text]').textContent = t.sound[2]; }
  });
  const movie = $('#film');
  const cover = $('.film-play');
  const chapters = $('.film-chapters');
  function showControls() {
    cover.hidden = true;
    movie.controls = true;
  }
  function showFallback() {
    showControls();
    chapters.hidden = true;
    $('.film-fallback').hidden = false;
  }
  let cue;
  function playMovie(seconds) {
    showControls();
    cue = seconds;
    if (movie.readyState >= 1) movie.currentTime = seconds;
    movie.play().catch(() => {
      showControls();
      if (movie.error) showFallback();
    });
    const rect = movie.getBoundingClientRect();
    if (rect.top < $('header').offsetHeight || rect.bottom > innerHeight) {
      movie.scrollIntoView({block:'center'});
    }
  }
  movie.addEventListener('loadedmetadata', () => {
    if (cue != null) movie.currentTime = cue;
    cue = null;
  });
  movie.addEventListener('play', () => { showControls(); audio.pause(); });
  audio.addEventListener('play', () => movie.pause());
  movie.addEventListener('error', showFallback);
  if (movie.canPlayType('video/mp4') && !movie.error) {
    movie.controls = false;
    cover.hidden = false;
    chapters.hidden = false;
    cover.addEventListener('click', () => {
      playMovie(0);
      movie.focus({preventScroll:true});
    });
    all('[data-seek]').forEach(btn => btn.addEventListener('click', () => playMovie(Number(btn.dataset.seek))));
  } else showFallback();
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
    if (supported(value) && !fromPath() && !new URLSearchParams(location.search).has('lang')) setLanguage(value);
  });
  section();
  const shots = all('.shot img');
  const dialog = $('#media').closest('dialog');
  let mode, index, touch;
  function show(next) {
    const list = t[mode];
    index = (next + list.length) % list.length;
    const isShot = mode === 'gallery';
    dialog.classList.toggle('lightbox', isShot);
    const media = document.createElement(isShot ? 'img' : 'div');
    if (isShot) {
      media.alt = list[index];
      const shot = shots[index];
      media.width = Number(shot.getAttribute('width'));
      media.height = Number(shot.getAttribute('height'));
      media.src = shot.src;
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
    if (!dialog.open) { movie.pause(); dialog.showModal(); }
  }
  all('.card').forEach((el,i) => el.addEventListener('click', () => { mode = 'features'; show(i); }));
  all('.shot').forEach(el => el.addEventListener('click', e => {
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

(() => {
  const letter = document.getElementById('bethesda-letter');
  if (!letter || typeof letter.showModal !== 'function') return;
  const key = 'projectgeck.bethesda-letter.v1.dismissed';
  try { if (sessionStorage.getItem(key) === 'yes') return; } catch {}
  for (const button of letter.querySelectorAll('[data-dismiss]')) {
    button.addEventListener('click', () => letter.close());
  }
  letter.addEventListener('close', () => {
    try { sessionStorage.setItem(key, 'yes'); } catch {}
    document.querySelector('header .brand')?.focus({preventScroll:true});
  }, {once:true});
  letter.showModal();
})();
