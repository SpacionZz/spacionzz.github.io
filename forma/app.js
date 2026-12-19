'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const money = sum => new Intl.NumberFormat('ru-RU').format(sum) + ' ₽';
const classes = ['Купе / седан', 'Кроссовер', 'Внедорожник'];
const services = [
  { id: 'polish', name: 'Полировка кузова', prices: [15000, 18500, 22000], hours: 8,
    description: 'Возвращаем глубину цвета и убираем мелкие следы от щёток и неудачных моек.',
    steps: ['Мойка и очистка от битума и металлических вкраплений', 'Замер толщины лака и пробная полировка', 'Коррекция лака и проверка под направленным светом'] },
  { id: 'film', name: 'Защитная плёнка', prices: [65000, 76000, 88000], hours: 16,
    description: 'Оклеиваем переднюю часть автомобиля прозрачной полиуретановой плёнкой. Она принимает на себя мелкие камни и дорожный песок.',
    steps: ['Подготовка и обезжиривание поверхности', 'Оклейка капота, бампера, передних крыльев и зеркал', 'Подворот краёв, сушка и контроль прилегания'] },
  { id: 'ceramic', name: 'Керамика', prices: [24000, 28000, 32000], hours: 12,
    description: 'Наносим гидрофобное покрытие. Вода собирается в капли, а дорожную грязь легче смыть.',
    steps: ['Глубокая очистка кузова и обезжиривание', 'Нанесение керамического состава в два слоя', 'Выдержка покрытия в помещении и проверка результата'] },
  { id: 'leather', name: 'Химчистка салона', prices: [12000, 14500, 17500], hours: 8,
    description: 'Очищаем обивку, ковролин и панели. Для кожи, ткани и пластика подбираем разные составы.',
    steps: ['Сухая уборка салона и багажника', 'Локальная обработка пятен и глубокая чистка', 'Сушка салона и защитный уход за кожей и пластиком'] }
];

const projects = [
  { name: 'Porsche 911 Turbo S', photo: 'hero', detail: 'porsche', services: ['film', 'ceramic'], label: 'Защитная плёнка и керамика', type: 0,
    story: 'Владелец часто ездит по трассе. Закрыли полиуретаном капот, бампер, передние крылья и зеркала. На остальные панели нанесли керамику, чтобы кузов было легче мыть.' },
  { name: 'BMW M4 Competition', photo: 'bmw', detail: 'bmw', services: ['polish', 'ceramic'], label: 'Полировка и керамика', type: 0,
    story: 'Под светом ламп на тёмно-зелёном лаке были видны круговые следы от моек. Убрали их в два прохода и покрыли кузов керамикой. В отражениях снова видны чёткие линии.' },
  { name: 'Range Rover Sport', photo: 'range', detail: 'range', services: ['film', 'leather'], label: 'Защитная плёнка и химчистка', type: 2,
    story: 'После зимы очистили ковролин от следов реагентов и вернули коже матовую фактуру. Перед дальней поездкой оклеили плёнкой переднюю часть кузова и зеркала.' }
];

const reviews = [
  ['Алексей В.', 'Porsche 911', 'Забирал машину вечером и специально попросил показать края плёнки под лампой. Даже на зеркалах пришлось присмотреться, чтобы найти стык.'],
  ['Мария К.', 'Range Rover Sport', 'Думала, что пятно на светлом сиденье уже ничем не вывести. После химчистки его не видно. И в салоне нет резкого запаха, для меня это было важно.'],
  ['Илья С.', 'BMW M4', 'На солнце весь капот был в мелких кругах. Ребята показали пробный участок и объяснили, сколько лака можно снять. После полировки цвет стал гораздо глубже.'],
  ['Роман Д.', 'Audi A6', 'Сразу договорились о цене и времени. К пятнице успели и плёнку наклеить, и салон почистить. На следующий день спокойно уехал в отпуск.'],
  ['София Н.', 'Volvo XC60', 'Езжу по городу каждый день. После керамики грязь смывается проще, а на первой мойке ещё и показали, как ухаживать за покрытием.']
];

function showMenu(open) {
  $('.header').classList.toggle('open', open);
  $('.menu').setAttribute('aria-expanded', String(open));
  $('.menu').setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
$('.menu').onclick = event => {
  const opening = !$('.header').classList.contains('open');
  showMenu(opening);
  if (opening && event.detail === 0) $('.navigation a').focus();
};
document.addEventListener('click', event => {
  if (!event.target.closest('.menu')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('.header').classList.contains('open')) {
    showMenu(false);
    $('.menu').focus();
  }
});
$('.header').addEventListener('focusout', event => {
  if (event.relatedTarget && !$('.header').contains(event.relatedTarget)) showMenu(false);
});

// Both carousels stay still until the visitor chooses a slide.
function carousel(section, length, render) {
  let index = 0;
  let start;
  const move = step => {
    index = (index + step + length) % length;
    render(index);
  };
  $(section + ' .prev').onclick = () => move(-1);
  $(section + ' .next').onclick = () => move(1);
  $(section).addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !event.target.closest('header') ? event.touches[0] : null;
  }, {passive: true});
  $(section).addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.6) move(dx < 0 ? 1 : -1);
    start = null;
  });
  render(index);
}

carousel('.hero', projects.length, index => {
  const car = projects[index];
  $$('.hero-photos img').forEach((img, i) => img.classList.toggle('active', index === i));
  $('.counter b').textContent = String(index + 1).padStart(2, '0');
  $('.counter i').style.setProperty('--offset', index * 100 + '%');
  $('.car-caption b').textContent = car.name;
  $('.car-caption small').textContent = car.label;
  $('.car-caption').onclick = () => projectDialog(car);
});

carousel('#reviews', reviews.length, index => {
  $('.review-grid').innerHTML = [0,1,2].map(offset => {
    const [name, car, quote] = reviews[(index + offset) % reviews.length];
    return `<figure class="review panel">
      <div class="stars" aria-label="5 из 5">${icon('star').repeat(5)}</div>
      <blockquote>${quote}</blockquote>
      <figcaption><span class="avatar" aria-hidden="true">${name.split(' ').map(word => word[0]).join('')}</span>
      <div><b>${name}</b><small>${car}</small></div></figcaption></figure>`;
  }).join('');
});

const range = $('.comparison input');
range.oninput = () => {
  $('.comparison').style.setProperty('--split', range.value + '%');
  range.setAttribute('aria-valuetext', range.value + '% до, ' + (100 - range.value) + '% после');
  $('.before-tag').hidden = +range.value < 25;
  $('.after-tag').hidden = +range.value > 75;
};
range.oninput();

function card(image, title, caption, arrow) {
  return `<button class="photo-card" aria-haspopup="dialog">
    <img src="assets/${image}.webp" loading="lazy" alt="">
    <span class="card-foot"><span><strong>${title}</strong><small>${caption}</small></span>
    <span class="circle">${icon(arrow)}</span></span></button>`;
}

$('.service-grid').innerHTML = services.map(s => card(s.id, s.name, 'от ' + money(s.prices[0]), 'plus')).join('');
$$('.service-grid button').forEach((btn, i) => btn.onclick = () => serviceDialog(services[i]));

$('.work-grid').innerHTML = projects.map(p => card('detail-' + p.detail, p.name, p.label, 'ne')).join('');
$$('.work-grid button').forEach((btn, i) => btn.onclick = () => projectDialog(projects[i]));
$$('.filters button').forEach(filter => {
  filter.onclick = () => {
    const id = filter.dataset.filter;
    $$('.filters button').forEach(btn => btn.setAttribute('aria-pressed', btn === filter));
    $$('.work-grid button').forEach((btn, i) => {
      btn.hidden = id !== 'all' && !projects[i].services.includes(id);
    });
  };
});

const modal = $('#details');
$('.close').onclick = () => modal.close();
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
function showDetails(contents, selection, type) {
  $('.modal-body').innerHTML = contents;
  $('.modal-body .button').onclick = () => {
    modal.close();
    if (selection) {
      if (type !== undefined) $$('.car-options input')[type].checked = true;
      for (const input of $$('.service-options input')) {
        input.checked = selection.includes(input.value);
      }
      recalculate();
    }
  };
  modal.showModal();
  modal.scrollTop = 0;
}
function serviceDialog(s) {
  showDetails(`<img src="assets/${s.id}.webp" alt="">
    <div class="modal-text">
      <h2 id="modal-heading">${s.name}</h2>
      <div class="meta">от ${money(s.prices[0])} <span>${icon('clock')} от ${s.hours} ч</span></div>
      <p>${s.description}</p>
      <ul>${s.steps.map(step => '<li>' + icon('tick') + step + '</li>').join('')}</ul>
      <a class="button accent" href="#calculator">Выбрать услугу ${icon('ne')}</a>
    </div>`, [s.id]);
}
function projectDialog(project) {
  const list = services.filter(s => project.services.includes(s.id));
  const price = list.reduce((sum, s) => sum + s.prices[project.type], 0);
  showDetails(`<img class="whole-car" src="assets/${project.photo}.webp" alt="${project.name}">
    <div class="modal-text">
      <h2 id="modal-heading">${project.name}</h2>
      <div class="meta">${project.label}</div>
      <p>${project.story}</p>
      <div class="result-line"><span>Стоимость работ</span><strong>${money(price)}</strong></div>
      <a class="button accent" href="#calculator">Рассчитать такой уход ${icon('ne')}</a>
    </div>`, project.services, project.type);
}
$('.price-list').onclick = () => {
  showDetails(`<div class="modal-text prices">
    <h2 id="modal-heading">Все цены</h2>
    <p>Базовые цены по классам автомобилей, ₽</p>
    <table><thead><tr><th>Услуга</th>${classes.map(name => '<th>' + name + '</th>').join('')}</tr></thead>
    <tbody>${services.map(s => '<tr><th>' + s.name + '</th>' + s.prices.map((price,i) =>
      '<td data-label="' + classes[i] + '">' + price.toLocaleString('ru-RU') + '</td>').join('') + '</tr>').join('')}</tbody></table>
    <a class="button accent" href="#calculator">К калькулятору ${icon('ne')}</a></div>`);
};

const profiles = [
  'M8 24H3v-6l4-3 15-3 12-6h17l14 7 11 2 2 9h-8M20 24h38M25 14h37M43 7v7',
  'M8 24H3v-8l5-3 13-2 12-7h28l11 6 4 1 2 13h-8M20 24h38M25 12h42M44 5v7',
  'M8 24H3V13l16-3 8-8h43l6 8 2 1v13h-8M20 24h38M24 11h49M41 3v8M56 3v8'
];
$('.car-options').innerHTML = classes.map((name,i) => `<label>
    <input type="radio" name="class" value="${i}" ${i === 0 ? 'checked' : ''}>
    <svg viewBox="0 0 81 32" aria-hidden="true"><path d="${profiles[i]}"/><circle cx="14" cy="24" r="6"/><circle cx="64" cy="24" r="6"/></svg>
    <span>${name}</span></label>`).join('');
$('.service-options').innerHTML = services.map(s => `<label>
    <input type="checkbox" value="${s.id}" ${s.id === 'polish' || s.id === 'ceramic' ? 'checked' : ''}>
    <span class="box">${icon('tick')}</span>${s.name}<span class="price"></span></label>`).join('');

const form = $('#request');
const fields = form.elements;
const confirmation = $('.confirmation');
let summary;
function recalculate(useSelection = true) {
  const type = +$('.car-options input:checked').value;
  const selections = $$('.service-options input');
  const chosen = services.filter((s,i) => selections[i].checked);
  $$('.service-options .price').forEach((span,i) => span.textContent = money(services[i].prices[type]));
  const total = chosen.reduce((sum,s) => sum + s.prices[type], 0);
  const hours = chosen.reduce((sum,s) => sum + s.hours, 0);
  const selected = chosen.length > 0;
  const apply = selected && useSelection;
  const list = chosen.map(s => s.name).join(', ') + ' · от ' + money(total);
  summary = apply ? classes[type] + ' · ' + list : 'Подобрать уход на осмотре';
  $('.estimate').innerHTML = `<div class="summary-class">${icon('car')}${classes[type]}</div>
    <div class="positions">${selected ? chosen.map(s => '<div class="result-line"><span>' + s.name + '</span><b>' + money(s.prices[type]) + '</b></div>').join('') :
      '<p>Выберите услуги или запишитесь на осмотр, чтобы подобрать уход вместе с мастером.</p>'}</div>
    <div class="total">Итого <strong>${selected ? 'от ' + money(total) : '—'}</strong></div>
    <div class="duration">${selected ? icon('clock') + ' Срок работ от ' + hours + ' ч' : 'Стоимость после осмотра'}</div>`;
  $('.booking-summary').innerHTML = apply
    ? '<span><small>' + classes[type] + '</small>' + list + '</span><a href="#calculator">Изменить</a>'
    : '<span>' + summary + '</span><a href="#calculator">Выбрать услуги</a>';
  form.hidden = false;
  confirmation.hidden = true;
}
$('.selections').onchange = () => recalculate();
$('.summary a').onclick = () => recalculate();
// The initial calculator is a sample. Direct bookings start with a consultation.
recalculate(false);

function dateLimit(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}
fields.date.min = dateLimit(1);
fields.date.max = dateLimit(90);
for (let hour=10; hour<=19; hour++) fields.time.add(new Option(hour + ':00', hour + ':00'));
function clearError() {
  $('.error').textContent = '';
  $$('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
}
form.oninput = clearError;
function invalid(field, message) {
  $('.error').textContent = message;
  field.setAttribute('aria-invalid','true');
  field.focus();
}
form.onsubmit = event => {
  event.preventDefault();
  clearError();
  const phone = fields.phone.value.trim();
  if (!/[a-zа-яё]/i.test(fields.client.value)) return invalid(fields.client,'Введите имя.');
  if (!/^(?:\+7|7|8)?\d{10}$/.test(phone.replace(/[\s()–-]/g,''))) return invalid(fields.phone,'Введите номер телефона из 10 цифр или с кодом +7.');
  if (!fields.model.value.trim()) return invalid(fields.model,'Укажите марку и модель автомобиля.');
  if (!fields.date.value || !fields.date.validity.valid || fields.date.value < dateLimit(1)) return invalid(fields.date,'Выберите дату в ближайшие 90 дней, начиная с завтрашнего дня.');
  if (!fields.time.value) return invalid(fields.time,'Выберите время визита.');
  const day = new Date(fields.date.value + 'T12:00:00').toLocaleDateString('ru-RU', {day:'numeric', month:'long',year:'numeric'});
  $('.result').replaceChildren();
  for (const line of [day + ' в ' + fields.time.value, fields.client.value.trim() + ' · ' + phone, fields.model.value.trim(), summary]) {
    const p = document.createElement('p');
    p.textContent = line;
    $('.result').append(p);
  }
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus({preventScroll:true});
  confirmation.scrollIntoView({block:'center'});
};
// Never enable native form submission if the local demo fails to initialise.
form.querySelector('[type=submit]').disabled = false;
$('.edit').onclick = () => {
  form.hidden = false;
  confirmation.hidden = true;
  fields.client.focus();
};
let toastTimeout;
$('.copy').onclick = async () => {
  const address = $('.copy span');
  try {
    await navigator.clipboard.writeText(address.textContent);
    $('.toast').textContent = 'Адрес скопирован';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(address);
    $('.toast').textContent = 'Адрес выделен для копирования';
  }
  $('.toast').classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => $('.toast').classList.remove('visible'), 2500);
};

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('appear');
      entrance.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -24px'});
  $$('.block').forEach(section => entrance.observe(section));
}
