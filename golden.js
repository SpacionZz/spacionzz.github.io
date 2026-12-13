// The original transparent phones stay at their native aspect ratios. The controls
// are positioned inside each phone so they track the artwork at any screen size.
function setupShop(root, state) {
  const steps = [
    {
      screen: 'search',
      tab: tr('Поиск', 'Search'),
      title: tr('Найти кроссовки', 'Find the sneakers'),
      hint: tr('Выбери красно-белые Air Jordan в выдаче. На карточке уже видны цена и доступные размеры.',
               'Select the red and white Air Jordans. The listing shows the price and available sizes.'),
      action: tr('Открыть товар', 'View product')
    },
    {
      screen: 'product',
      tab: tr('Товар', 'Product'),
      title: tr('Выбрать размер', 'Choose a size'),
      hint: tr('Выбери размер и количество на экране телефона, затем добавь кроссовки в корзину.',
               'Pick a size and quantity on the phone, then add the sneakers to the cart.'),
      action: tr('В корзину', 'Add to cart')
    },
    {
      screen: 'cart',
      tab: tr('Корзина', 'Cart'),
      title: tr('Проверить корзину', 'Review the cart'),
      hint: tr('Проверь размер и стоимость доставки. Измени количество пар, чтобы увидеть новый итог.',
               'Check the size and shipping cost. Change the quantity to see the total update.'),
      action: tr('К оплате', 'Checkout')
    },
    {
      screen: 'payment',
      tab: tr('Оплата', 'Payment'),
      title: tr('Оплатить заказ', 'Pay for the order'),
      hint: tr('Адрес, способ оплаты и сумма собраны на одном экране. Кнопка «Оплатить» завершит демонстрацию.',
               'Review the address, payment method and total. Tap “Оплатить” on the phone to finish the demo.'),
      action: tr('Завершить демо', 'Finish demo')
    }
  ];

  const backLabel = tr('Предыдущий шаг', 'Previous step');
  const replay = tr('Начать заново', 'Start again');
  const sizeLabel = tr('Размер', 'Size');
  const sizes = [38, 39, 40, 41, 42, 43, 44, 45];
  const quantity = `<div class="quantity">
    <button type="button" data-action="minus" aria-label="${tr('Уменьшить количество', 'Decrease quantity')}">−</button>
    <span data-count></span>
    <button type="button" data-action="plus" aria-label="${tr('Увеличить количество', 'Increase quantity')}">+</button>
  </div>`;

  const sizeButtons = sizes.map(size =>
    `<button type="button" data-size="${size}" ${size < 40 ? 'disabled' : ''}>${size}</button>`
  ).join('');
  const product = `<div class="sizes" role="group" aria-label="${sizeLabel}">${sizeButtons}</div>${quantity}`;
  const cart = `<span class="cart-size"></span>${quantity}
    <span class="cart-price" data-total></span><span class="cart-total" data-total></span>`;

  root.innerHTML = `
    <div class="shop-tabs" role="group" aria-label="${tr('Шаги покупки', 'Shopping steps')}">
      ${steps.map((step, i) => `<button type="button" data-step="${i}"><span>${num(i+1)}</span> ${step.tab}</button>`).join('')}
    </div>
    <div class="shop-stage">
      <div class="phone">
        ${steps.map((step,i) => `<div class="screen ${step.screen}" inert>
          <img width="668" height="1368" draggable="false" src="assets/golden-${step.screen}.png" alt="${step.title}">
          ${i ? `<button type="button" class="screen-back" data-action="back" aria-label="${backLabel}"></button>` : ''}
          ${[ '', product, cart, '<span class="payment-total" data-total></span>' ][i]}
          <button type="button" class="screen-next" data-action="next" aria-label="${step.action}"></button>
        </div>`).join('')}
        <div class="shop-result" inert>
          <strong>${tr('Готово', 'Done')}</strong>
          <span class="result-summary"></span>
          <button type="button" data-action="next">${replay} ↻</button>
        </div>
      </div>
    </div>
    <div class="shop-detail">
      <div class="shop-copy" aria-live="polite" aria-atomic="true">
        <h2></h2>
        <p></p>
      </div>
      <div class="touch-options">
        <div class="touch-sizes" role="group" aria-label="${sizeLabel}">${sizeButtons}</div>
        <div class="touch-order">${quantity}<span data-total aria-live="polite"></span></div>
      </div>
      <div class="shop-actions">
        <button type="button" class="shop-back" data-action="back" aria-label="${backLabel}">←</button>
        <button type="button" class="shop-forward" data-action="next"></button>
      </div>
    </div>`;

  function updateOrder() {
    root.querySelectorAll('[data-size]').forEach(button => {
      button.setAttribute('aria-pressed', Number(button.dataset.size) === state.size);
    });
    root.querySelector('.cart-size').textContent = sizeLabel + ' ' + state.size;
    root.querySelector('.result-summary').textContent = sizeLabel + ' ' + state.size + ' · ' + state.quantity + ' × 22 000 ₽';
    root.querySelectorAll('[data-count]').forEach(label => label.textContent = state.quantity);
    root.querySelectorAll('[data-total]').forEach(label => {
      label.textContent = (22000 * state.quantity).toLocaleString('ru-RU') + ' ₽';
    });
    root.querySelectorAll('[data-action="minus"]').forEach(button => button.disabled = state.quantity === 1);
    root.querySelectorAll('[data-action="plus"]').forEach(button => button.disabled = state.quantity === 99);
  }

  function setStep(index) {
    const done = index === steps.length;
    const current = Math.min(index, steps.length - 1);
    const step = steps[current];
    const focusOnPhone = root.querySelector('.phone').contains(document.activeElement);
    state.step = index;
    root.dataset.screen = done ? 'finished' : step.screen;
    root.style.setProperty('--step', current);
    root.classList.toggle('finished', done);
    root.querySelector('.shop-result').inert = !done;
    root.querySelectorAll('[data-step]').forEach((tab, i) => {
      tab.setAttribute('aria-current', i === current ? 'step' : 'false');
      tab.classList.toggle('reached', i <= current);
    });
    root.querySelectorAll('.screen').forEach((screen, i) => {
      screen.classList.toggle('showing', i === current);
      screen.inert = i !== current || done;
    });
    root.querySelector('.shop-copy h2').textContent = done ? tr('Сценарий пройден', 'Demo complete') : step.title;
    root.querySelector('.shop-copy p').textContent = done
      ? tr('Ты прошёл путь от поиска до оплаты. Попробуй ещё раз с другим размером или количеством.',
           'You made it from search to payment. Try another size or quantity to explore the flow again.')
      : step.hint;
    root.querySelector('.shop-back').disabled = index === 0;
    const next = root.querySelector('.shop-forward');
    next.innerHTML = done ? replay + ' <span aria-hidden="true">↻</span>' : step.action + ' <span aria-hidden="true">→</span>';
    if (focusOnPhone) {
      const target = root.querySelector(done ? '.shop-result button' : '.showing .screen-next');
      target.focus({preventScroll: true});
    }
  }

  function advance() {
    if (state.step < steps.length) return setStep(state.step + 1);
    state.quantity = 1;
    state.size = 42;
    updateOrder();
    setStep(0);
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {step, size, action} = button.dataset;
    if (step !== undefined) return setStep(Number(step));
    if (action === 'back') return setStep(Math.max(0, state.step - 1));
    if (action === 'next') return advance();
    if (size) state.size = Number(size);
    if (action === 'minus') state.quantity--;
    if (action === 'plus') state.quantity++;
    updateOrder();
  });
  root.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = state.step + (event.key === 'ArrowRight' ? 1 : -1);
    if (next < 0 || next >= steps.length) return;
    setStep(next);
    root.querySelector('[data-step="' + next + '"]').focus({preventScroll: true});
  });
  enableSwipe(root.querySelector('.shop-stage'), direction => {
    const next = state.step + direction;
    if (next >= 0 && next < steps.length) setStep(next);
  });
  updateOrder();
  setStep(state.step);
}
