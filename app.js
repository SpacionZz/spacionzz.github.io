const $ = selector => document.querySelector(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let english = saved('portfolio-language', 'ru') === 'en';
let layout = saved('portfolio-layout', 'grid') === 'list' ? 'list' : 'grid';
let deckIndex = 0;
let frameIndex = 0;
let viewerFrames = [];
let activeProject;
let demoState;
let pageTransition;
const deckStyle = {
  forma: ['#65843a', '-7deg'], golden: ['#d28b19', '-3deg'], pulse: ['#d03d67', '4deg'],
  investify: ['#5a8476', '-5deg'], mancars: ['#576c92', '2deg'], thailand: ['#467c78', '0deg']
};
const deckOrder = Object.keys(deckStyle).map(id => projects.find(project => project.id === id));
const tr = (ru, en) => english ? en : ru;
const loc = pair => pair[english ? 1 : 0];
const num = n => String(n).padStart(2, '0');
const person = () => tr('Арсен Урдуханов', 'Arsen Urdukhanov');
const route = p => '#project/' + p.id;
const cover = p => 'assets/' + p.id + '-cover.webp';
function frameImage(p, frame) {
  const localized = typeof frame[0] === 'string';
  const key = localized ? frame[0] + tr('-ru', '-en') : frame[0];
  const name = p.id + '-' + key;
  const [width, height, fullWidth, ext = 'jpg'] = localized
    ? [1120, 1640, p.id === 'thailand' ? 0 : 2240, 'webp']
    : frameSizes[p.id][key - 1];
  const preview = 'assets/' + name + '.webp';
  const full = fullWidth ? 'assets/full/' + name + '.' + ext : preview;
  return { preview, full, width, height, fullWidth };
}
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const marker = '<i class="accent-line" aria-hidden="true"></i>';

function card(p, index) {
  const featured = index === 0 || p.featured;
  return `<a class="project-card ${featured ? 'featured' : ''}" href="${route(p)}">
    <div class="card-image"><img src="${cover(p)}" alt="" loading="${featured ? 'eager' : 'lazy'}"></div>
    <div class="card-info"><div class="card-meta"><span>${num(index + 1)} / ${num(projects.length)}</span><i></i>${loc(p.kind)}</div>
    <div class="card-title"><h3>${loc(p.name)}</h3>${arrow}</div>
    <p>${loc(p.intro)}</p>${featured ? `<span class="case-link">${tr('Смотреть кейс','View case study')} <b aria-hidden="true">↗</b></span>` : ''}</div>
  </a>`;
}

function deck() {
  return deckOrder.map(p => {
    return `<a class="print" href="${route(p)}" aria-label="${tr('Открыть проект','Open project')} ${loc(p.name)}">
      <img src="${cover(p)}" alt=""><span class="print-caption"><b>${loc(p.name)}</b><span>${loc(p.sector)}</span></span></a>`;
  }).join('');
}

function arrangeDeck() {
  const places = ['front', 'middle', 'back'];
  const count = deckOrder.length;
  document.querySelectorAll('.print').forEach((print, i) => {
    const offset = (i - deckIndex + count) % count;
    print.className = 'print ' + (places[offset] || (offset === count - 1 ? 'leaving' : 'waiting'));
    print.inert = offset !== 0;
  });
  const [ink, rotation] = deckStyle[deckOrder[deckIndex].id];
  $('.studio').style.setProperty('--print-ink', ink);
  $('.ink-rings').style.rotate = rotation;
  $('#deck-counter').textContent = num(deckIndex + 1) + ' / ' + num(count);
}

// Draw a family of offset rings, like overlapping lines on a printed record sleeve.
function drawRings() {
  const canvas = $('.ink-rings');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = 2;
  canvas.width = 700 * scale;
  canvas.height = 400 * scale;
  ctx.scale(scale, scale);
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = '#37332c';
  for (let i = 0; i < 38; i++) {
    const t = i / 37;
    ctx.beginPath();
    ctx.ellipse(340 + 32*t, 191 - 12*t, 318 - t*96, 93 + t*40, -.25 + .57*t, 0, 2*Math.PI);
    ctx.stroke();
  }
}

function portrait() {
  return `<button class="portrait" type="button" aria-label="${tr('Фото Арсена','Photo of Arsen')}">
    <img width="640" height="640" src="assets/arsen.jpg" draggable="false" alt="${tr('Арсен на мосту','Arsen on a bridge')}">
  </button>`;
}

function home() {
  return `<section class="hero wrap" id="home"><div class="intro">
    <div class="eyebrow">${marker}${tr('Портфолио дизайнера','Designer portfolio')}</div>
    <div class="signature"><h1>${tr('Арсен','Arsen')}<br><em>${tr('Урдуханов','Urdukhanov')}</em><span class="period">.</span></h1>${portrait()}</div>
    <p>${tr('UX/UI-дизайнер из Санкт-Петербурга. Проектирую сайты и мобильные приложения.','UX/UI designer based in Saint Petersburg. I design websites and mobile apps.')}</p>
    <a class="underlink" href="#work">${tr('Смотреть работы','Explore my work')} <span aria-hidden="true">↓</span></a>
    </div><div class="studio"><canvas class="ink-rings" aria-hidden="true"></canvas><div class="prints" id="prints">${deck()}</div>
    <div class="deck-controls"><span class="deck-counter" id="deck-counter"></span><button type="button" id="shuffle">${tr('Листать','Shuffle')} <span aria-hidden="true">↻</span></button></div></div></section>
    <section class="work wrap" id="work"><div class="work-title"><div><h2>${tr('Избранные работы','Selected work')}<sup>${num(projects.length)}</sup></h2></div>
    <div class="layout-control" role="group" aria-label="${tr('Вид проектов','Project layout')}">
      <button data-layout="grid" type="button" aria-label="${tr('Сетка','Grid')}" title="${tr('Сетка','Grid')}"><i class="grid-icon"></i></button>
      <button data-layout="list" type="button" aria-label="${tr('Список','List')}" title="${tr('Список','List')}"><i class="list-icon"></i></button>
    </div></div><div id="cards" class="cards">${projects.map(card).join('')}</div></section>
    <section id="about" class="about wrap"><div class="about-photo"><div class="section-label">${marker}${tr('Обо мне','About me')}</div>${portrait()}</div><div>
      <h2>${tr('От графики к интерфейсам','From graphics to interfaces')}<span class="period">.</span></h2>
      <p>${tr(
        'Меня зовут Арсен. Я UX/UI-дизайнер и веб-разработчик из Санкт-Петербурга. Почти полтора года я работал SMM-дизайнером в сети автотехцентров ZetAuto. Делал рекламные баннеры и шаблоны для постов в соцсетях.',
        'I’m Arsen, a UX/UI designer and web developer based in Saint Petersburg. For nearly a year and a half, I worked as a social media designer at ZetAuto, a local network of auto repair shops. I created banner ads and reusable post templates.'
      )}</p>
      <p>${tr(
        'Для сайта ZetAuto я обновил меню выбора марки автомобиля. Собрал названия и логотипы в сетку карточек, чтобы водителю было проще найти свою марку. В макете страницы филиала я разместил под картой часы работы, контакты и две кнопки — «Записаться на сервис» и «Вызвать эвакуатор».',
        'I redesigned the menu on ZetAuto’s website to help drivers find their car brand. I used a grid of cards, each pairing a name with its logo. In my mockup for a branch page, I grouped opening hours and contact details below the map, alongside buttons to book a service or call a tow truck.'
      )}</p>
      <p>${tr(
        'Сейчас я проектирую сайты и мобильные приложения в Figma. По образованию я программист, поэтому сам верстаю страницы и проверяю, как они работают на телефоне и компьютере. С заказчиками общаюсь напрямую — от обсуждения задачи до запуска.',
        'Today I design websites and mobile apps in Figma. My background in programming lets me build the pages myself and test them on phones and desktops. I work directly with clients from our first conversation through launch.'
      )}</p>
      <div class="tags"><span>Figma</span><span>${tr('Прототипирование','Prototyping')}</span><span>${tr('Адаптивный дизайн','Responsive design')}</span></div>
    </div></section>
    <section class="contact wrap" id="contact"><div class="section-label">${marker}${tr('Контакты','Contact')}</div><div><h2>${tr('Обсудим проект?','Have a project in mind?')}</h2><a class="email" href="mailto:arsenfinland@gmail.com">arsenfinland@gmail.com ${arrow}</a><a class="telegram" href="https://t.me/Spacion">Telegram ${arrow}</a></div></section>`;
}

function frameMarkup(p, index, previewOnly = false) {
  const frame = p.frames[index];
  const title = frame[english ? 2 : 1];
  const { preview, full, width, height, fullWidth } = frameImage(p, frame);
  const sources = !previewOnly && fullWidth > width
    ? `srcset="${preview} ${width}w, ${full} ${fullWidth}w" sizes="auto, (max-width: 700px) 92vw, 46vw"`
    : '';
  const button = `<button class="frame" type="button" data-frame="${index}" aria-label="${tr('Увеличить','Enlarge')} — ${title}">
    <img width="${width}" height="${height}" loading="lazy" ${sources} src="${preview}" alt="${title}">
  </button>`;
  const caption = frame[english ? 4 : 3];
  return `<figure style="--ratio:${width/height}">${button}
    <figcaption>${title}${caption ? '<p>' + caption + '</p>' : ''}</figcaption>
  </figure>`;
}

function gallery(p) {
  let index = 4;
  return p.rows.map(count => {
    const items = Array.from({length: count}, () => frameMarkup(p, index++));
    return `<div class="gallery-row" data-count="${count}">${items.join('')}</div>`;
  }).join('');
}

function casePage(p) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const shop = p.id === 'golden';
  const forma = p.id === 'forma';
  return `<article class="case-page wrap" data-project="${p.id}">
    <a class="backlink" href="#work">← ${tr('Все работы','All work')}</a>
    <div class="case-lead ${shop ? 'shop-lead' : 'demo-lead'}">
      <header class="case-head">
        <div class="eyebrow">${marker}${loc(p.kind)} · ${loc(p.sector)}</div>
        <h1>${loc(p.name)}<span class="period">.</span></h1>
        <p>${loc(p.demo)}</p>
      </header>
      <section id="${shop ? 'shop' : 'demo'}" aria-label="${loc(p.name)}"></section>
    </div>
    <section class="story"><h2>${tr('О проекте','About the project')}</h2><div><p>${loc(p.story)}</p>${forma ? formaNote() : ''}</div></section>
    ${forma ? formaStudyHeading() : ''}
    <div class="gallery-row studies" data-count="4">${[0,1,2,3].map(i => frameMarkup(p, i)).join('')}</div>
    ${forma ? formaGallery(p) : `<section class="mockups">
      <div class="mockup-heading">
        <h2>${tr('Макеты','Mockups')}</h2>
        ${p.id === 'thailand' ? '' : `<button type="button" class="underlink" id="open-screens" aria-haspopup="dialog">${tr('Экраны крупно','View screens')} ${arrow}</button>`}
      </div>
      <div class="gallery">${gallery(p)}</div>
    </section>`}
    <a class="next-case" href="${route(next)}"><span>${tr('Следующий проект','Next project')}</span><b>${loc(next.name)} ↗</b></a></article>`;
}

function setLayout() {
  const cards = $('#cards');
  if (!cards) return;
  cards.classList.toggle('as-list', layout === 'list');
  document.querySelectorAll('[data-layout]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layout === layout)));
}

function themeLabel() {
  const name = document.documentElement.dataset.theme === 'dark'
    ? tr('Включить светлую тему', 'Switch to light mode')
    : tr('Включить тёмную тему', 'Switch to dark mode');
  $('#theme').title = name;
  $('#theme').setAttribute('aria-label', name);
}

function render() {
  const hash = location.hash;
  const project = projects.find(p => route(p) === hash);
  const audio = $('#demo audio');
  if (audio) {
    demoState.elapsed = audio.currentTime;
    audio.pause();
  }
  if (project !== activeProject) demoState = project?.id === 'golden' ? {step: 0, size: 42, quantity: 1} : {};
  activeProject = project;
  document.documentElement.lang = english ? 'en' : 'ru';
  document.title = (activeProject ? loc(activeProject.name) + ' — ' : '') + person() + ' — ' + tr('UX/UI-дизайнер','UX/UI Designer');
  document.querySelector('meta[name="description"]').content = activeProject ? loc(activeProject.intro) : tr('Арсен Урдуханов — UX/UI-дизайнер. Избранные интерфейсы сайтов и мобильных приложений.', 'Arsen Urdukhanov — UX/UI designer. Selected website and mobile app interfaces.');
  $('#brand-name').textContent = person();
  $('#nav').innerHTML = `<a href="#work">${tr('Работы','Work')}</a><a href="#about">${tr('Обо мне','About')}</a>`;
  $('#talk').innerHTML = '<span class="talk-label">' + tr('Связаться','Contact') + '</span> ' + arrow;
  $('#talk').setAttribute('aria-label', tr('Связаться','Contact'));
  themeLabel();
  $('#skip').textContent = tr('К содержанию','Skip to content');
  $('#lang').innerHTML = english ? 'RU <i>/</i> <b>EN</b>' : '<b>RU</b> <i>/</i> EN';
  $('#lang').setAttribute('aria-label', tr('Switch to English','Переключить на русский'));
  $('#credit').textContent = '© ' + new Date().getFullYear() + ' ' + person();
  $('#top').textContent = tr('Наверх ↑','Back to top ↑');
  $('#top').href = activeProject ? route(activeProject) : '#home';
  $('#main').innerHTML = activeProject ? casePage(activeProject) : home();
  if ($('#shop')) setupShop($('#shop'), demoState);
  if ($('#demo')) demos[project.id]($('#demo'), demoState);
  if (!activeProject) { setLayout(); arrangeDeck(); drawRings(); }
}

function navigate(origin) {
  for (const modal of document.querySelectorAll('dialog[open]')) modal.close();
  if (origin?.deck) deckIndex = origin.deckIndex;
  const sameHome = !activeProject && $('#home') && !location.hash.startsWith('#project/');
  if (!sameHome) render();
  if (!activeProject && origin) {
    const item = $(`${origin.deck ? '.print' : '.project-card'}[href="#project/${origin.id}"]`);
    if (item) {
      const sameLayout = origin.width === innerWidth && origin.height === innerHeight &&
        origin.english === english && origin.layout === layout;
      if (sameLayout || origin.deck) window.scrollTo({top:origin.scroll, behavior:'instant'});
      else item.scrollIntoView({block:'center', behavior:'instant'});
      item.focus({preventScroll:true});
      return item.querySelector('img');
    }
  }
  const target = document.getElementById(location.hash.slice(1));
  if (target && !['home','main'].includes(target.id)) target.scrollIntoView({behavior: 'instant'});
  else window.scrollTo({top:0, behavior:'instant'});
  return activeProject ? projectPreview() : null;
}

function projectPreview() {
  return $('.travel-browser, .case-lead .phone, .car-stage .current img, .forma-preview:not([hidden]) img');
}

function inView(element) {
  if (!element) return false;
  const box = element.getBoundingClientRect();
  return box.top < innerHeight && box.bottom > 0;
}

// Keep the originating card with its history entry so Back can restore its position.
function changePage(hash, link) {
  const returning = activeProject && !hash.startsWith('#project/');
  const card = link?.matches('.project-card, .print') ? link : null;
  const origin = card ? {
    id:hash.slice('#project/'.length), deck:card.matches('.print'), scroll:scrollY,
    width:innerWidth, height:innerHeight, deckIndex, english, layout
  } : null;
  const restore = returning && !link ? history.state?.returnTo : null;
  const previous = card?.querySelector('img') || (restore && projectPreview());
  const shared = inView(previous);
  const update = () => {
    if (link) {
      if (origin) history.replaceState({returnTo: origin}, '');
      history.pushState({from:origin}, '', hash);
    }
    return navigate(restore);
  };
  const root = document.documentElement;
  const direction = returning ? 'back' : 'forward';
  if (reducedMotion.matches || !document.startViewTransition) {
    pageTransition?.cancel();
    delete root.dataset.direction;
    update();
    if (!reducedMotion.matches) {
      root.dataset.direction = direction;
      pageTransition = $('#main').animate([{opacity: .3, transform: `translateY(${returning ? -16 : 16}px)`},
        {opacity:1,transform:'none'}], {duration:420,easing:'cubic-bezier(.22,.72,.22,1)'});
      pageTransition.onfinish = () => { delete root.dataset.direction; };
    }
    return;
  }
  root.dataset.direction = direction;
  if (shared) previous.style.viewTransitionName = 'project-cover';
  let destination;
  const transition = document.startViewTransition(() => {
    if (shared) previous.style.viewTransitionName = '';
    destination = update();
    if (!shared || !inView(destination)) return;
    destination.style.viewTransitionName = 'project-cover';
    const image = destination.matches('img') ? destination : destination.querySelector('.current img, .showing img');
    if (!image) return;
    // Let cached artwork paint before the snapshot without blocking on slow networks.
    return Promise.race([image.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 180))]);
  });
  transition.finished.finally(() => {
    if (destination) destination.style.viewTransitionName = '';
    delete root.dataset.direction;
  });
}

function enableSwipe(element, callback) {
  const horizontal = (dx, dy) => Math.abs(dx) > Math.abs(dy) * 1.5;
  let start;
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !element.classList.contains('zoomed') ? event.touches[0] : null;
  }, {passive: true});
  element.addEventListener('touchmove', event => {
    if (!start || !event.cancelable || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - start.clientX;
    const dy = event.touches[0].clientY - start.clientY;
    if (Math.abs(dx) > 8 && horizontal(dx, dy)) event.preventDefault();
  }, {passive: false});
  element.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && horizontal(dx, dy)) callback(dx < 0 ? 1 : -1);
  }, {passive: true});
}

function setZoom(zoomed, point) {
  const viewport = $('.viewer-scroll');
  const image = $('#large');
  const bounds = image.getBoundingClientRect();
  viewport.classList.toggle('zoomed', zoomed);
  if (zoomed && image.classList.contains('high-res')) {
    // Keep the detail that was tapped in view. The + button starts at the top.
    const x = point ? (point.clientX - bounds.left) / bounds.width : .5;
    const y = point ? (point.clientY - bounds.top) / bounds.height : 0;
    viewport.scrollTo(x * image.offsetWidth - viewport.clientWidth / 2,
                      y * image.offsetHeight - viewport.clientHeight / 2);
  } else viewport.scrollTo(0,0);
  $('#zoom').setAttribute('aria-pressed', zoomed);
  $('#zoom').setAttribute('aria-label', zoomed ? tr('Уместить целиком','Fit image') : tr('Увеличить','Zoom in'));
  $('#zoom').textContent = zoomed ? '−' : '+';
}

function openGallery(index) {
  viewerFrames = activeProject.frames.map(frame => ({
    ...frameImage(activeProject, frame), title: frame[english ? 2 : 1],
    longPage: activeProject.id === 'forma' && frame[0] >= 25
  }));
  showFrame(index);
}

function openScreens() {
  const screens = [...document.querySelectorAll('.demo-view img, .screen img')];
  viewerFrames = screens.map(image => ({
    title: image.alt, full: image.dataset.full || image.getAttribute('src'),
    preview: image.getAttribute('src'), screen: true
  }));
  const selected = screens.findIndex(image => image.closest('.current, .showing'));
  showFrame(Math.max(selected, 0));
}

function showFrame(index) {
  const count = viewerFrames.length;
  frameIndex = (index + count) % count;
  const { title, full, preview, fullWidth, screen, longPage, width } = viewerFrames[frameIndex];
  large.classList.toggle('long-page', !!longPage);
  large.classList.toggle('narrow-page', !!longPage && width < 600);
  large.classList.toggle('high-res', !!(fullWidth || screen));
  large.classList.toggle('device', !!screen);
  large.alt = title;
  // Keep the small version visible while the original is on its way.
  const placeholder = $('#viewer-preview');
  const waiting = full !== preview;
  large.hidden = waiting;
  placeholder.hidden = !waiting;
  if (waiting) placeholder.src = preview;
  $('#zoom').disabled = waiting;
  large.onload = () => {
    large.classList.toggle('handset', !!screen && large.naturalHeight > large.naturalWidth);
    large.hidden = false;
    placeholder.hidden = true;
    $('#zoom').disabled = false;
  };
  large.onerror = () => {
    large.onerror = null;
    if (waiting) large.src = preview;
  };
  large.src = full;
  $('#view-count').textContent = num(frameIndex + 1) + ' / ' + num(count);
  $('#view-caption').textContent = title;
  $('#viewer').setAttribute('aria-label',loc(activeProject.name));
  $('#close-view').setAttribute('aria-label',tr('Закрыть','Close'));
  $('#prev').setAttribute('aria-label',tr('Предыдущий кадр','Previous frame'));
  $('#next').setAttribute('aria-label',tr('Следующий кадр','Next frame'));
  if (!$('#viewer').open) $('#viewer').showModal();
  document.body.classList.add('modal-open');
  setZoom(false);
}

// A palette change should never rebuild the active demo or interrupt playback.
$('#theme').addEventListener('click', () => {
  chosenTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  save('portfolio-theme', chosenTheme);
  setTheme();
  themeLabel();
});
systemTheme.addEventListener('change', () => {
  if (chosenTheme) return;
  setTheme();
  themeLabel();
});
$('#lang').addEventListener('click', () => {
  english = !english;
  save('portfolio-language', english ? 'en' : 'ru');
  render();
});
$('#main').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.layout) {
    layout = button.dataset.layout;
    save('portfolio-layout',layout);
    setLayout();
  } else if (button.id === 'shuffle') {
    deckIndex = (deckIndex + 1) % deckOrder.length;
    arrangeDeck();
  } else if (button.hasAttribute('data-frame')) openGallery(Number(button.dataset.frame));
  else if (button.id === 'open-screens') openScreens();
});

// Keep native hash links for direct access. On the home page, glide between sections.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || event.button !== 0) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  if (link.hash.startsWith('#project/') || (activeProject && ['#work','#about','#contact','#home'].includes(link.hash))) {
    event.preventDefault();
    const origin = history.state?.from;
    if (link.matches('.backlink') && origin && !origin.deck && history.length > 1) history.back();
    else changePage(link.hash, link);
    return;
  }
  if (activeProject || !['#work','#about','#contact','#home'].includes(link.hash)) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  if (link.hash === '#home') window.scrollTo({top:0, behavior});
  else $(link.hash).scrollIntoView({behavior});
});
$('#close-view').onclick = () => $('#viewer').close();
const large = $('#large');
const viewerScroll = $('.viewer-scroll');
const isZoomed = () => viewerScroll.classList.contains('zoomed');
let panStart;
let dragged = false;
large.draggable = false;
large.onpointerdown = event => {
  dragged = false;
  if (!isZoomed() || event.pointerType !== 'mouse' || event.button !== 0 || !large.classList.contains('high-res')) return;
  large.setPointerCapture(event.pointerId);
  panStart = { x: event.clientX, y: event.clientY, left: viewerScroll.scrollLeft, top: viewerScroll.scrollTop };
};
large.onpointermove = event => {
  if (!panStart) return;
  const dx = event.clientX - panStart.x;
  const dy = event.clientY - panStart.y;
  if (!dragged && Math.hypot(dx, dy) < 4) return;
  dragged = true;
  large.classList.add('panning');
  viewerScroll.scrollTo(panStart.left - dx, panStart.top - dy);
};
large.onlostpointercapture = () => {
  panStart = null;
  large.classList.remove('panning');
};
large.onclick = event => { if (!dragged) setZoom(!isZoomed(), event); };
$('#zoom').onclick = () => setZoom(!isZoomed());
enableSwipe($('.viewer-scroll'), direction => showFrame(frameIndex + direction));
$('#prev').onclick = () => showFrame(frameIndex-1);
$('#next').onclick = () => showFrame(frameIndex+1);
$('#viewer').addEventListener('close',()=>document.body.classList.remove('modal-open'));
$('#viewer').addEventListener('keydown',event => {
  if (event.key === 'ArrowLeft') showFrame(frameIndex-1);
  if (event.key === 'ArrowRight') showFrame(frameIndex+1);
});
$('#skip').onclick = event => {
  event.preventDefault();
  $('#main').focus();
};
$('#top').onclick = event => {
  event.preventDefault();
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
};
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', () => {
  if (activeProject || location.hash.startsWith('#project/')) changePage(location.hash);
  else navigate();
});
navigate();
