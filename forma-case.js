// FORMA uses the portfolio's native case routing, localisation and image viewer.
function formaNote() {
  return `<p class="forma-note">${tr(
    'Личный проект. Изображения созданы в ImageGen, цены и отзывы приведены для примера. Форма показывает сценарий записи и не отправляет данные.',
    'A personal project with ImageGen visuals, sample prices and fictional reviews. The booking form demonstrates the flow without sending any data.'
  )}</p>`;
}

function formaStudyHeading() {
  return `<div class="forma-study-heading">
    <h2>${tr('UX/UI-разбор','UX/UI study')}</h2>
    <a class="underlink" href="assets/FORMA-UX-UI.pdf" target="_blank" rel="noopener" hreflang="ru">${tr('Открыть PDF','PDF in Russian')} ${arrow}</a>
  </div>`;
}

function formaGallery(p) {
  // 4 study boards, then pairs of screen captures (desktop first).
  const pairStart = section => 4 + 2 * section;
  const deviceLabels = [tr('ПК','Desktop'),tr('Телефон','Mobile')];
  const screenLink = (section,device,label) => `<button type="button" class="forma-link" data-frame="${pairStart(section)+device}"
    aria-haspopup="dialog">${label} ${arrow}</button>`;
  const extraScreens = {1:[7,8], 3:[9], 6:[10,11]};
  const rows = formaScreens.slice(0,7).map(([ru,en,ruNote,enNote],i) => {
    const details = (extraScreens[i] || []).map(extra => {
      const label = loc(formaScreens[extra]);
      return `<span class="forma-extra">${screenLink(extra,0,label)}${screenLink(extra,1,label)}</span>`;
    }).join('');
    return `<section class="forma-row">
      <div class="forma-comment">
        <span class="forma-number">${num(i+1)} / 07</span>
        <h3>${tr(ru,en)}</h3>
        <p>${tr(ruNote,enNote)}</p>
        ${details ? '<div class="forma-detail-links">' + details + '</div>' : ''}
      </div>
      <div class="forma-pair">
        ${frameMarkup(p,pairStart(i),true)}
        ${frameMarkup(p,pairStart(i)+1,true)}
      </div>
    </section>`;
  }).join('');
  return `<section class="mockups forma-gallery" data-device="${demoState.device || 'mobile'}">
    <div class="mockup-heading">
      <h2>${tr('Экраны сайта','Website screens')}</h2>
      <div class="forma-full">
        <span>${tr('Вся страница','Full page')}</span>
        ${deviceLabels.map((label,i)=>screenLink(12,i,label)).join('')}
      </div>
    </div>
    <div class="forma-devices" role="group" aria-label="${tr('Версия сайта','Screen size')}">
      ${['desktop','mobile'].map((device,i) => `<button type="button" data-device="${device}">${deviceLabels[i]}</button>`).join('')}
    </div>
    ${rows}
  </section>`;
}

function setupForma(root,state) {
  state.split ??= 50;
  state.tab ??= 'design';
  state.device ??= 'mobile';
  const before = tr('До','Before');
  const after = tr('После','After');
  const labels = {design:tr('Макеты','Layouts'), compare:tr('До и после','Before & after')};
  root.innerHTML = `
    <div class="demo-stage forma-stage">
      <button type="button" class="forma-preview forma-cover" data-frame="4" aria-haspopup="dialog" aria-label="${tr('Увеличить первый экран','Enlarge the home screen')}">
        <img src="assets/forma-cover.webp" width="1800" height="1280" alt="${tr('Лендинг FORMA на ноутбуке и телефоне','FORMA landing page on a laptop and phone')}">
      </button>
      <div class="forma-preview forma-compare" hidden>
        <img src="forma/assets/after.webp" alt="${tr('Глянцевое крыло BMW после полировки','BMW paint after polishing')}">
        <img src="forma/assets/before.webp" alt="${tr('Крыло BMW до мойки','BMW paint before washing')}">
        <span>${before}</span><span>${after}</span>
        <i aria-hidden="true"><svg viewBox="0 0 30 20"><path d="M10 4 4 10l6 6m10-12 6 6-6 6"/></svg></i>
        <input type="range" min="0" max="100" value="${state.split}" aria-label="${tr('Сравнить поверхность до и после полировки','Compare the paint before and after polishing')}">
      </div>
    </div>
    <div class="demo-controls">
      <div class="forma-tabs" role="group" aria-label="${tr('Интерактивный просмотр','Interactive preview')}">
        ${Object.entries(labels).map(([key,title])=>`<button type="button" data-tab="${key}">${title}</button>`).join('')}
      </div>
      <a class="forma-launch" href="forma/index.html" target="_blank" rel="noopener" hreflang="ru">
        ${tr('Открыть лендинг','Open website in Russian')} ${arrow}
      </a>
    </div>`;
  const compare = root.querySelector('.forma-compare');
  const slider = compare.querySelector('input');
  slider.oninput = () => {
    state.split = +slider.value;
    slider.setAttribute('aria-valuetext',state.split + '% ' + before + ', ' + (100-state.split) + '% ' + after);
    compare.style.setProperty('--split', state.split + '%');
    compare.querySelector('span:first-of-type').hidden = state.split < 25;
    compare.querySelector('span:last-of-type').hidden = state.split > 75;
  };
  slider.oninput();
  function selectTab(tab) {
    state.tab = tab;
    root.querySelector('.forma-cover').hidden = tab !== 'design';
    compare.hidden = tab !== 'compare';
    root.querySelectorAll('[data-tab]').forEach(button => button.setAttribute('aria-pressed', button.dataset.tab === tab));
  }
  root.querySelectorAll('[data-tab]').forEach(button => button.onclick = () => selectTab(button.dataset.tab));
  selectTab(state.tab);

  const gallery = $('.forma-gallery');
  function selectDevice(device) {
    const at = gallery.querySelector('.forma-devices').getBoundingClientRect().bottom;
    const anchor = [...gallery.querySelectorAll('.forma-row')].find(row => row.getBoundingClientRect().bottom > at);
    const top = anchor?.getBoundingClientRect().top;
    gallery.dataset.device = state.device = device;
    gallery.querySelectorAll('button[data-device]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.device === device));
    if (anchor && top < at) window.scrollBy({top:anchor.getBoundingClientRect().top - top, behavior:'instant'});
  }
  gallery.querySelectorAll('button[data-device]').forEach(button => button.onclick = () => selectDevice(button.dataset.device));
  selectDevice(state.device);
}

demos.forma = setupForma;
