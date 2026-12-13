// The paper intro is only part of the initial document, never a route change.
const opening = $('.overture');
function finishOpening() {
  document.body.classList.remove('opening');
  opening.remove();
}
if (reducedMotion.matches) finishOpening();
else {
  opening.addEventListener('animationend', event => {
    if (event.target === opening) finishOpening();
  });
  window.setTimeout(finishOpening, 1800);
}

// Both portraits share one counter, even if the language changes.
const outtake = $('#outtake');
let taps = 0;
$('#main').addEventListener('click', event => {
  const photo = event.target.closest('.portrait');
  if (!photo) return;
  taps++;
  if (!reducedMotion.matches) {
    photo.getAnimations().filter(animation => animation.id === 'tap').forEach(animation => animation.cancel());
    photo.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(.91) rotate(' + (taps % 2 ? -4 : 4) + 'deg)', offset: .24 },
      { transform: 'scale(1.04)', offset: .62 },
      { transform: 'scale(1)' }
    ], {id: 'tap', duration: 360, easing: 'ease-out'});
  }
  if (taps !== 10) return;
  taps = 0;
  const image = outtake.querySelector('img');
  image.alt = tr('Арсен с шимпанзе', 'Arsen with a chimpanzee');
  image.src = 'assets/outtake.jpg';
  $('#outtake-title').textContent = tr('Тайный соавтор', 'Secret collaborator');
  outtake.querySelector('.dismiss').setAttribute('aria-label', tr('Закрыть', 'Close'));
  outtake.showModal();
  document.body.classList.add('modal-open');
});
outtake.addEventListener('click', () => outtake.close());
outtake.addEventListener('close', () => document.body.classList.remove('modal-open'));

// Ease into the cursor at the same speed on 60 and 120 Hz displays.
const glow = $('.cursor-glow');
const canGlow = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let x, y, targetX, targetY, lastTime, glowFrame;
function moveGlow(time) {
  const ease = 1 - Math.exp(-Math.max(1, time - lastTime) / 78);
  lastTime = time;
  x += (targetX - x) * ease;
  y += (targetY - y) * ease;
  glow.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
  glowFrame = Math.hypot(targetX - x, targetY - y) > .3 ? requestAnimationFrame(moveGlow) : null;
}
function hideGlow() {
  glow.classList.remove('visible');
  cancelAnimationFrame(glowFrame);
  glowFrame = null;
  x = undefined;
}
document.addEventListener('pointermove', event => {
  if (!canGlow.matches || event.pointerType !== 'mouse') return;
  targetX = event.clientX;
  targetY = event.clientY;
  if (x === undefined) {
    x = targetX;
    y = targetY;
    glow.classList.add('visible');
  }
  if (!glowFrame) {
    lastTime = performance.now() - 12;
    glowFrame = requestAnimationFrame(moveGlow);
  }
}, {passive: true});
document.documentElement.addEventListener('pointerleave', hideGlow);
window.addEventListener('blur', hideGlow);
canGlow.addEventListener('change', hideGlow);
