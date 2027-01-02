(() => {
  const cart = document.querySelector('.cart');
  const add = cart.querySelector('#add-plug');
  const stepper = cart.querySelector('.quantity');
  const plus = cart.querySelector('#more-plugs');
  const minus = cart.querySelector('#fewer-plugs');
  const modes = cart.querySelectorAll('.modes button');
  const steps = cart.querySelectorAll('.steps span');
  const ring = cart.querySelector('.ring');
  const wave = cart.querySelector('.reward-wave');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const speakerPrice = 4200;
  const plugPrice = 800;
  const tiers = [
    { threshold: 3000, percent: 5 },
    { threshold: 5000, percent: 10 },
    { threshold: 8000, percent: 15 }
  ];
  const money = value => value.toLocaleString('ru-RU') + ' ₽';
  const subtotal = () => speakerPrice + quantity * plugPrice;
  let quantity = 0;
  let ripple, pulse;

  function stopWave() {
    ripple?.cancel();
    pulse?.cancel();
  }

  function celebrate() {
    stopWave();
    if (reduced.matches || !wave.animate) return;
    ripple = wave.animate([
      { transform: 'scale(.05)', opacity: 0 },
      { opacity: 1, offset: .09 },
      { opacity: .82, offset: .45 },
      { transform: 'scale(1)', opacity: 0 }
    ], { duration: 940, easing: 'cubic-bezier(.17,.6,.32,1)' });
    pulse = ring.animate([
      { transform: 'scale(.94)' },
      { transform: 'scale(1.11)', offset: .34 },
      { transform: 'scale(.98)', offset: .68 },
      { transform: 'scale(1)' }
    ], { duration: 460, easing: 'ease-out' });
  }

  function render() {
    const en = document.documentElement.lang === 'en';
    const label = (ru, english) => en ? english : ru;
    const cashback = cart.dataset.mode === 'cashback';
    const total = subtotal();
    const level = tiers.filter(tier => tier.threshold <= total).length;
    const percent = tiers[level - 1].percent;
    const next = tiers[level];
    const reward = total * percent / 100;

    for (const mode of modes) {
      mode.setAttribute('aria-pressed', String(mode.dataset.mode === cart.dataset.mode));
    }
    cart.classList.toggle('added', quantity > 0);
    add.hidden = quantity > 0;
    stepper.hidden = !quantity;
    cart.querySelector('#plug-count').value = quantity;
    cart.querySelector('#plug-price').textContent = money(Math.max(1, quantity) * plugPrice);
    cart.querySelector('#status').textContent = quantity
      ? quantity > 1 ? quantity + ' × ' + money(plugPrice) : label('В корзине', 'In your cart')
      : label('Подходит к колонке', 'Works with the speaker');

    let progress = 0;
    steps.forEach((step, i) => {
      const start = i ? tiers[i - 1].threshold : 0;
      const fraction = Math.max(0, Math.min(1, (total - start) / (tiers[i].threshold - start)));
      step.style.setProperty('--fill', fraction * 100 + '%');
      progress += fraction;
    });
    ring.style.setProperty('--fill', progress / tiers.length * 100 + '%');
    ring.textContent = percent + '%';
    const target = cart.querySelector('#target');
    if (next) {
      const remaining = money(next.threshold - total);
      const goal = next.percent + '%';
      target.textContent = cashback
        ? label('Ещё ' + remaining + ' до кешбэка ' + goal, remaining + ' more for ' + goal + ' cashback')
        : label('Ещё ' + remaining + ' до скидки ' + goal, remaining + ' more for ' + goal + ' off');
    } else {
      target.textContent = cashback
        ? label('Максимальный кешбэк ' + percent + '%', 'Maximum cashback of ' + percent + '%')
        : label('Максимальная скидка ' + percent + '%', 'Maximum discount of ' + percent + '%');
    }
    cart.querySelector('#subtotal').textContent = money(total);
    cart.querySelector('#reward').textContent = cashback
      ? label('Кешбэк после доставки', 'Cashback after delivery')
      : label('Скидка ', 'Discount ') + percent + '%';
    cart.querySelector('#amount').textContent = (cashback ? '+' : '−') + money(reward);
    cart.querySelector('#payable').textContent = money(cashback ? total : total - reward);
  }

  function change(delta) {
    const previous = subtotal();
    const focusAdd = document.activeElement === add;
    const focusMinus = document.activeElement === minus;
    quantity = Math.max(0, quantity + delta);
    render();
    if (focusAdd) plus.focus({preventScroll: true});
    if (!quantity && focusMinus) add.focus({preventScroll: true});
    if (tiers.some(({threshold}) => previous < threshold && subtotal() >= threshold)) celebrate();
    else if (delta < 0) stopWave();
  }

  for (const mode of modes) {
    mode.addEventListener('click', () => {
      cart.dataset.mode = mode.dataset.mode;
      render();
    });
  }
  add.addEventListener('click', () => change(1));
  plus.addEventListener('click', () => change(1));
  minus.addEventListener('click', () => change(-1));
  reduced.addEventListener?.('change', stopWave);
  new MutationObserver(render).observe(document.documentElement, { attributeFilter: ['lang'] });
  render();
  add.disabled = false;
})();
