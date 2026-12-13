// The same destination can be reached from a full-size control or a target in a mockup.
function demoButton(page, label) {
  return `<button type="button" data-page="${page}">${label}</button>`;
}

function target(page, label, left, top, width, height, highlight = false) {
  return `<button type="button" class="target ${highlight ? 'beacon' : ''}" data-page="${page}" aria-label="${label}"
    style="left:${left}%;top:${top}%;width:${width}%;height:${height}%"></button>`;
}

function bindScreens(root, state, screens, onChange) {
  const views = [...root.querySelectorAll('[data-view]')];
  const pages = views.map(view => view.dataset.view);
  const stage = root.querySelector('.demo-stage');
  function select(page) {
    if (!pages.includes(page)) return;
    const phoneFocused = stage.contains(document.activeElement);
    state.page = page;
    stage.dataset.current = page;
    for (const view of views) {
      view.inert = view.dataset.view !== page;
      view.classList.toggle('current', !view.inert);
    }
    root.querySelectorAll('[data-page]').forEach(button => {
      button.setAttribute('aria-pressed', button.dataset.page === page);
    });
    const note = root.querySelector('.demo-note');
    if (note) note.textContent = screens[page];
    if (phoneFocused) stage.focus({preventScroll:true});
    if (onChange) onChange(page);
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-page]');
    if (button) select(button.dataset.page);
  });
  function move(direction) {
    select(pages[(pages.indexOf(state.page) + direction + pages.length) % pages.length]);
  }
  stage.addEventListener('keydown', event => {
    if (event.target.matches('input')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  enableSwipe(stage, move);
  select(state.page || pages[0]);
  return select;
}

function phoneScreens(id, screens, controls) {
  return `<div class="demo-stage" tabindex="0" aria-label="${tr('Интерактивный макет','Interactive preview')}">
    <div class="phone">
      ${Object.keys(screens).map(page => `<div class="demo-view" data-view="${page}" inert>
        <img draggable="false" src="assets/${id}-${page}.webp" data-full="assets/full/${id}-${page}.png" alt="${screens[page]}">
        ${controls[page]}
      </div>`).join('')}
    </div>
  </div>`;
}

function setupCars(root, state) {
  state.days ??= 1;
  const devices = {
    laptop: tr('Ноутбук', 'Laptop'), tablet: tr('Планшет', 'Tablet'),
    phone: tr('Телефон', 'Phone'), desktop: tr('Монитор', 'Desktop')
  };
  root.innerHTML = `
    <div class="demo-stage car-stage" tabindex="0" aria-label="${tr('Варианты вёрстки','Screen layouts')}">
      ${Object.entries(devices).map(([id,name]) => `<div class="demo-view" data-view="${id}">
        <img draggable="false" src="assets/mancars-${id}.webp" alt="Li Auto L9 · ${name}">
        ${id === 'phone' ? `<button class="target car-rate" type="button" aria-label="${tr('Выбрать срок аренды','Choose rental period')}"></button>` : ''}
      </div>`).join('')}
    </div>
    <div class="demo-controls">
      <div class="device-picks">${Object.entries(devices).map(([id,name]) => demoButton(id,name)).join('')}</div>
      <div class="rental">
        <label for="days">${tr('Срок аренды','Rental period')}</label>
        <output for="days" id="duration"></output>
        <input id="days" min="1" max="14" type="range" value="${state.days}">
        <p>${tr('По тарифу с макета','Rate shown in the mockup')}<small>${tr('1 000 $ в день','$1,000 per day')}</small></p>
        <strong id="rent-total" aria-live="polite"></strong>
      </div>
    </div>`;
  const range = root.querySelector('#days');
  root.querySelector('.car-rate').onclick = () => {
    range.focus({preventScroll:true});
    range.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  function calculate() {
    state.days = range.valueAsNumber;
    const dayForm = new Intl.PluralRules(english ? 'en' : 'ru').select(state.days);
    const day = english ? {one:'day',other:'days'} : {one:'день',few:'дня',many:'дней'};
    $('#duration').textContent = state.days + ' ' + day[dayForm];
    $('#rent-total').textContent = tr(state.days + ' 000 $', '$' + state.days + ',000');
    range.style.setProperty('--value', (state.days - 1) / 13 * 100 + '%');
  }
  range.oninput = calculate;
  calculate();
  bindScreens(root, state, devices);
}

function setupPulse(root, state) {
  const home = tr('Главная', 'Home');
  const search = tr('Поиск', 'Search');
  const library = tr('Плейлисты', 'Playlists');
  const profile = tr('Профиль','Profile');
  const player = tr('Плеер', 'Player');
  const listen = tr('Поиск по звуку','Sound search');
  const favorites = tr('Любимое','Favourites');
  const screens = {
    player: tr('Включи демо или перемотай фрагмент на шкале.', 'Play the demo or scrub through the preview.'),
    home: tr('Открой обложку со звёздами в рекомендациях.', 'Choose the starry cover in the recommendations.'),
    search: tr('Нажми на звуковую волну в строке поиска.', 'Tap the waveform in the search bar.'),
    listen: tr('Коснись круга, чтобы увидеть пример результата поиска.', 'Tap the circle to open a sample match.'),
    library: tr('Открой «Любимое» по обложке с сердцем.', 'Select the heart cover to open Favourites.'),
    favorites: tr('Нажми на кнопку воспроизведения, чтобы послушать демо.', 'Press play to hear the demo.'),
    profile: tr('Из профиля можно вернуться к недавнему плейлисту.', 'Reopen a recent playlist from the profile.')
  };
  const nav = target('home', home, 9,88,18,8) + target('search',search,30,88,18,8)
    + target('library',library,52,88,18,8) + target('profile',profile,73,88,18,8);
  const time = seconds => '0:' + num(Math.floor(seconds));
  const controls = {
    player: target('home',home,7,3,15,8) + `
      <div class="track-seek">
        <input type="range" class="track-range" min="0" max="24" step="0.05" value="0" aria-label="${tr('Позиция в демо','Preview position')}">
        <span class="elapsed"></span><span>0:24</span>
      </div>
      <button type="button" class="track-toggle on-phone"></button>
      <button class="track-skip rewind" data-seconds="-5" aria-label="${tr('Назад на 5 секунд','Back 5 seconds')}"></button>
      <button class="track-skip forward" data-seconds="5" aria-label="${tr('Вперёд на 5 секунд','Forward 5 seconds')}"></button>`,
    home: nav + target('player',player,67,51,24,16,true) + target('profile',profile,80,9,15,8),
    search: nav + target('listen',listen,74,12,14,7,true),
    listen: nav + target('player',player,16,24,68,34,true),
    library: nav + target('favorites',favorites,9,17,28,16,true) + target('profile',profile,80,8,15,9),
    favorites: target('library',library,5,7,15,9) + target('player',player,50,37,18,9,true),
    profile: nav + target('favorites',favorites,5,42,45,21,true)
  };
  root.innerHTML = phoneScreens('pulse', { player, home, search, listen, library, favorites, profile }, controls) + `
    <div class="demo-controls">
      <div class="mix">
        <audio preload="metadata" src="assets/pulse-demo.wav"></audio>
        <button type="button" class="track-toggle"></button>
        <div class="wave-track">
          <div class="wave-label"><b>${tr('Демофрагмент','Audio preview')}</b><span><span class="elapsed"></span> / 0:24</span></div>
          <div class="wave-bars" aria-hidden="true">${Array.from({length:64},(_,i) =>
            `<i style="height:${20+75*Math.abs(Math.sin(i*.72)*Math.cos(i*.19))}%"></i>`).join('')}</div>
          <input type="range" class="track-range" min="0" max="24" step="0.05" value="0" aria-label="${tr('Перемотка','Seek')}">
        </div>
      </div>
      <div class="demo-nav">${demoButton('player',player)}${demoButton('home',home)}
        ${demoButton('search',search)}${demoButton('library',library)}${demoButton('profile',profile)}</div>
      <p class="demo-note" aria-live="polite"></p>
    </div>`;
  const select = bindScreens(root, state, screens);
  const audio = root.querySelector('audio');
  root.querySelector('[data-view="favorites"] [data-page="player"]').addEventListener('click', () => {
    if (audio.paused) root.querySelector('.mix .track-toggle').click();
  });
  const ranges = root.querySelectorAll('.track-range');
  const toggles = root.querySelectorAll('.track-toggle');
  const bars = root.querySelectorAll('.wave-bars i');
  if (state.elapsed) audio.currentTime = state.elapsed;
  function progress() {
    for (const range of ranges) range.value = audio.currentTime;
    const position = audio.currentTime / 24 * bars.length;
    bars.forEach((bar,i) => bar.classList.toggle('heard', i < position));
    root.querySelectorAll('.elapsed').forEach(el => el.textContent = time(audio.currentTime));
  }
  function playing() {
    root.classList.toggle('playing', !audio.paused);
    const label = audio.paused ? tr('Включить демо','Play preview') : tr('Пауза','Pause');
    toggles.forEach(button => button.setAttribute('aria-label', label));
  }
  audio.onplay = audio.onpause = playing;
  audio.ontimeupdate = progress;
  playing();
  progress();
  for (const range of ranges) range.oninput = () => {
    audio.currentTime = range.valueAsNumber;
    progress();
  };
  root.querySelectorAll('[data-seconds]').forEach(button => {
    button.onclick = () => { audio.currentTime = Math.max(0, Math.min(24, audio.currentTime + Number(button.dataset.seconds))); };
  });
  toggles.forEach(button => {
    button.onclick = () => {
      if (!audio.paused) return audio.pause();
      select('player');
      audio.play().catch(() => {
        root.querySelector('.demo-note').textContent = tr('Не удалось запустить звук. Попробуй ещё раз.', 'Playback failed. Please try again.');
      });
    };
  });
}

function setupInvestify(root, state) {
  const home = tr('Портфель','Portfolio');
  const search = tr('Поиск','Search');
  const settings = tr('Настройки','Settings');
  const info = tr('Информация','About');
  const day = tr('День','Day');
  const week = tr('Неделя','Week');
  const screens = {
    home: tr('Коснись первой карточки в портфеле, чтобы открыть график.', 'Tap the first holding to view its chart.'),
    day: tr('На графике выбран один день. Нажми 1W, чтобы сменить период.', 'The chart shows a day. Tap 1W to switch intervals.'),
    week: tr('Период изменился. Для возврата к дневному виду выбери 1D.', 'Switch back to the day view with 1D.'),
    search: tr('Li Auto можно открыть и из недавних просмотров.', 'Li Auto is also available under recently viewed.'),
    settings: tr('Переключись между настройками и информацией о приложении.', 'Switch between settings and app information.'),
    info: tr('Вкладки сохраняют контекст раздела при смене экрана.', 'Tabs keep the section in context while switching views.')
  };
  const nav = target('home',home,12,89,21,8) + target('search',search,38,89,22,8) + target('settings',settings,65,89,21,8);
  const graph = target('home',home,7,5,15,8) + target('day',day,15,23,15,7) + target('week',week,31,23,15,7);
  const tabs = nav + target('settings',settings,24,19,25,6) + target('info',info,50,19,25,6);
  const controls = {
    home: target('day','Li Auto',8,58,40,12,true) + '<button type="button" class="hide-balance"></button><span class="balance-mask">••••••</span>',
    day:graph, week:graph, search:nav+target('day','Li Auto',7,36,13,8,true), settings:tabs, info:tabs
  };
  root.innerHTML = phoneScreens('investify', { home, day, week, search, settings, info }, controls) + `
    <div class="demo-controls">
      <div class="asset-switch">
        <div><b>Li Auto</b> <span>LI</span></div>
        <div>${demoButton('day',day)}${demoButton('week',week)}</div>
      </div>
      <div class="demo-nav">${demoButton('home',home)}${demoButton('search',search)}${demoButton('settings',settings)}${demoButton('info',info)}</div>
      <p class="demo-note" aria-live="polite"></p>
    </div>`;
  const mask = root.querySelector('.hide-balance');
  function balance() {
    root.classList.toggle('masked', Boolean(state.hidden));
    mask.setAttribute('aria-label', state.hidden ? tr('Показать баланс','Show balance') : tr('Скрыть баланс','Hide balance'));
  }
  mask.onclick = () => {
    state.hidden = !state.hidden;
    balance();
  };
  balance();
  bindScreens(root,state,screens);
}

function setupTravel(root, state) {
  const sections = [
    [0, tr('Обложка','Cover')], [.19,tr('Маршрут','Itinerary')],
    [.35,tr('Проводники','Guides')], [.58,tr('Походы','Hikes')]
  ];
  const destinations = {thai: tr('Таиланд','Thailand'), turkey: tr('Турция','Turkey')};
  root.innerHTML = `
    <div class="demo-stage travel-stage" tabindex="0" aria-label="${tr('Листать страны','Browse countries')}">
      <div class="travel-browser">
        <div class="travel-bar"><i></i><b></b><span></span></div>
        <div class="travel-scroll" tabindex="0" aria-label="${tr('Прокрутить страницу','Scroll the page')}">
          ${Object.entries(destinations).map(([id,name]) => `
            <div class="demo-view" data-view="${id}">
              <img src="assets/thailand-${id === 'thai' ? 6 : 5}.webp" width="1434" height="4100" draggable="false" alt="${name}">
              ${target(id === 'thai' ? 'turkey' : 'thai', tr('Следующая страна','Next country'),22,11,55,4)}
            </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="demo-controls">
      <div class="countries">${demoButton('thai',destinations.thai)}${demoButton('turkey',destinations.turkey)}</div>
      <div class="guide-index">${sections.map(([offset,label],i) =>
        `<button type="button" data-section="${i}"><span>${num(i+1)}</span> ${label} <i aria-hidden="true">↓</i></button>`).join('')}</div>
    </div>`;
  const scroll = root.querySelector('.travel-scroll');
  const links = [...root.querySelectorAll('[data-section]')];
  function jump(index, smooth) {
    const top = scroll.scrollHeight * sections[index][0];
    const animate = smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroll.scrollTo({top, behavior: animate ? 'smooth' : 'instant'});
  }
  function mark() {
    const position = scroll.scrollTop / scroll.scrollHeight;
    state.section = sections.findLastIndex(([offset]) => position >= offset - .02);
    links.forEach((link,i) => link.setAttribute('aria-pressed', i === state.section));
  }
  const initialSection = state.section || 0;
  bindScreens(root, state, destinations, page => {
    root.querySelector('.travel-bar b').textContent = destinations[page];
    jump(0, false);
  });
  links.forEach((link,i) => link.onclick = () => jump(i,true));
  scroll.onscroll = mark;
  jump(initialSection, false);
  mark();
}

const demos = {mancars:setupCars, pulse:setupPulse, investify:setupInvestify, thailand:setupTravel};
