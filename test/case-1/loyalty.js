(() => {
  const cart = document.querySelector('.cart');
  const toggle = cart.querySelector('#add-plug');
  const modes = cart.querySelectorAll('.modes button');
  const speakerPrice = 4200;
  const plugPrice = 800;
  const threshold = 5000;
  const nextThreshold = 8000;
  let added = false;

  function render() {
    const en = document.documentElement.lang === 'en';
    const cashback = cart.dataset.mode === 'cashback';
    const money = value => value.toLocaleString('ru-RU') + ' ₽';
    const total = speakerPrice + (added ? plugPrice : 0);
    const reached = total >= threshold;
    const percent = reached ? 10 : 5;
    const reward = total * percent / 100;
    const remaining = money((reached ? nextThreshold : threshold) - total);
    const goal = reached ? '15%' : '10%';
    const label = (ru, english) => en ? english : ru;

    for (const mode of modes) {
      mode.setAttribute('aria-pressed', String(mode.dataset.mode === cart.dataset.mode));
    }
    cart.classList.toggle('added', added);
    cart.querySelector('#status').textContent = added
      ? label('В корзине', 'In your cart')
      : label('Подходит к колонке', 'Works with the speaker');
    cart.querySelector('.ring').textContent = percent + '%';
    cart.querySelector('#target').textContent = cashback
      ? label('Ещё ' + remaining + ' до кешбэка ' + goal, remaining + ' more for ' + goal + ' cashback')
      : label('Ещё ' + remaining + ' до скидки ' + goal, remaining + ' more for ' + goal + ' off');
    cart.querySelector('#subtotal').textContent = money(total);
    cart.querySelector('#reward').textContent = cashback
      ? label('Кешбэк после доставки', 'Cashback after delivery')
      : label('Скидка ', 'Discount ') + percent + '%';
    cart.querySelector('#amount').textContent = (cashback ? '+' : '−') + money(reward);
    cart.querySelector('#payable').textContent = money(cashback ? total : total - reward);
    toggle.textContent = added
      ? label('Убрать розетку', 'Remove plug')
      : label('Добавить розетку за ', 'Add plug for ') + money(plugPrice);
  }

  for (const mode of modes) {
    mode.addEventListener('click', () => {
      cart.dataset.mode = mode.dataset.mode;
      render();
    });
  }
  toggle.addEventListener('click', () => {
    added = !added;
    render();
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      cart.querySelector('.ring').animate?.([
        { transform: 'scale(.9)' },
        { transform: 'scale(1.06)', offset: .6 },
        { transform: 'scale(1)' }
      ], { duration: 340, easing: 'ease-out' });
    }
  });
  new MutationObserver(render).observe(document.documentElement, { attributeFilter: ['lang'] });
  render();
  toggle.disabled = false;
})();
