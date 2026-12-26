(() => {
  const root = document.querySelector('#letters');
  const sign = root.querySelector('#sort-sign');
  const other = root.querySelector('#sort-second');
  const split = root.querySelector('#sort-split');
  const explanation = root.querySelector('#sort-explanation');
  const link = root.querySelector('#sort-ref');
  const pair = root.querySelector('.sort-pair');
  const buttons = root.querySelectorAll('[data-sort]');
  // The same outlines form both the raised face and the printed impression.
  const samples = {
    a: { path: sign.getAttribute('d'), note: explanation.textContent, source: link.textContent },
    i: {
      path: 'M-37-46 Q-34-52-20-57 L-15-56 -7-49 -1-45 -9-39 Q-12-15-10 3 L-9 31 -1 42 -4 49 -16 55 -29 50 -36 45 -35 38 -26 32 -26-32 -36-40Z',
      second: 'M7-44 L23-57 Q30-57 34-50 L44-43 43-39 36-33 Q35-18 36-5 L35 11 37 32 44 40 43 45 27 55 7 42 16 31 16-32 7-39Z',
      note: 'Два оттиска i с одной страницы. Присмотритесь к нижним штрихам. Чтобы набрать букву дважды в одной форме, наборщику нужны были два бруска.',
      source: 'Алабер и Ранхель, рис. 2 · образцы 1 и 2 ↗', page: 8
    },
    pp: {
      path: 'M-62-39L-51-53 -37-43 -16-53 -1-44 8-51 17-44 34-54 57-41V17L35 31 17 24V44L26 50V53H-3V49L3 43V20L-17 31 -36 25V44L-28 51V53H-58V49L-52 42V-32Z M-36-36V15L-19 21 -14 17V-33L-29-41Z M17-36V15L33 21 40 16V-33L25-41Z',
      note: 'Лигатура pp. У соседних букв общий штрих. Две p помещаются на торце одного бруска, и слово занимает меньше места в строке.',
      source: 'Матфей, правый столбец · apparuit, Мф 1:20 ↗'
    },
    per: {
      path: 'M-37-42L-24-56 -10-46 11-56 36-42V11L13 24 -9 18V31L24 26V35L-9 40V48L1 54V57H-34V54L-28 49V43L-42 45V36L-28 34V-34Z M-9-39V9L8 14 16 10V-35L-2-44Z',
      note: 'Сокращение ꝑ. Черта пересекает ножку p. Здесь один знак читается как латинское per, а сочетание per prophetam означает «через пророка».',
      source: 'Матфей, правый столбец · per prophetam, Мф 1:22 ↗'
    }
  };
  let transition;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const sample = samples[button.dataset.sort];
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      sign.setAttribute('d', sample.path);
      other.setAttribute('d', sample.second || 'M0 0');
      split.setAttribute('d', sample.second ? 'M181 212V58L110 23' : 'M106 62H249M106 208H249');
      split.setAttribute('stroke', sample.second ? '#8a8a8f' : '#fff');
      explanation.textContent = sample.note;
      link.href = 'https://arxiv.org/pdf/1002.0140#page=' + (sample.page || 5);
      link.textContent = sample.source;
      transition?.cancel();
      if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        transition = pair.animate?.([{opacity:.55, transform:'translateY(3px)'},{opacity:1, transform:'none'}],
          {duration:240, easing:'ease-out'});
      }
    });
  }
  root.querySelector('.sort-options').removeAttribute('inert');
})();
