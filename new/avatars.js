(() => {
  'use strict';

  const button = document.getElementById('avatar');
  const bubble = document.getElementById('greeting');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const path = '/new/media/avatars/';

  // Frame names follow the rows of “avatars set” in Figma.
  const avatars = [
    ['01', 'ru', 'Привет!', '👋'],
    ['02', 'en', 'oiia.'],
    ['03', 'it', 'Ciao!', '☀'],
    ['04', 'fi', 'Moi!', '↟'],
    ['05', 'de', 'Hallo!', '☕'],
    ['18', 'fr', 'Salut !', '✎'],
    ['06', 'sv', 'Hej!', '◆'],
    ['07', 'es', '¡Hola!', '☼'],
    ['33', 'gd', 'Halò!', '♫'],
    ['09', 'pt', 'Olá!', '✿'],
    ['10', 'sw', 'Jambo!', '≈'],
    ['11', 'nl', 'Hoi!', '⚡'],
    ['12', 'ga', 'Dia duit!', '☘'],
    ['13', 'lt', 'Labas!', '✧'],
    ['14', 'hu', 'Szia!', '☄'],
    ['15', 'pl', 'Cześć!', '◎'],
    ['19', 'is', 'Hæ!', '❄'],
    ['20', 'cs', 'Ahoj!', '⚙'],
    ['21', 'et', 'Tere!', '⊕'],
    ['22', 'mt', 'Bonġu!', '✵'],
    ['25', 'tr', 'Merhaba!', '☽'],
    ['23', 'lv', 'Sveiki!', '☯'],
    ['24', 'bg', 'Здравей!', '❖'],
    ['26', 'ro', 'Bună!', '♠'],
    ['27', 'uk', 'Привіт!', '⚑'],
    ['28', 'sr', 'Здраво!', '⚒'],
    ['29', 'cy', 'Shwmae!', '♧'],
    ['30', 'id', 'Halo!', '♡'],
    ['31', 'eu', 'Kaixo!', '★'],
    ['32', 'haw', 'Aloha!', '☺'],
    ['36', 'da', 'Hejsa!', '○'],
    ['35', 'hr', 'Bok!', '◐'],
    ['37', 'sk', 'Čau!', '✶'],
    ['38', 'ca', 'Hola!', '=^.^='],
    ['39', 'mi', 'Kia ora!', '☂']
  ];

  const conserveData = () => navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType);
  const sounds = [1, 2, 3].map(n => {
    const audio = new Audio();
    audio.preload = conserveData() ? 'none' : 'auto';
    audio.src = path + 'tap-' + n + '.mp3';
    return audio;
  });
  let remaining = [];
  let lastSound;

  async function playSound() {
    if (!remaining.length) remaining = sounds.slice();
    const choices = remaining.filter(sound => sound !== lastSound);
    const sound = choices[Math.floor(Math.random() * choices.length)];
    remaining.splice(remaining.indexOf(sound), 1);
    lastSound = sound;
    try {
      sound.currentTime = 0;
      await sound.play();
    } catch {
      // The interaction also works with audio blocked.
    }
  }

  // Sample a damped spring, keeping layout and the pointer target stationary.
  function springIn(element, start, lift) {
    const frames = Array.from({ length: 31 }, (_, i) => {
      const t = i / 30;
      const offset = i === 30 ? 0 : Math.exp(-6 * t) * (Math.cos(12 * t) + .5 * Math.sin(12 * t));
      return { transform: 'translateY(' + lift * offset + 'px) scale(' + (1 - (1 - start) * offset) + ')' };
    });
    element.animate(frames, { duration: 440 });
  }

  let shown = 0;
  let requested = 0;
  const adjacent = new Map();
  const wrap = index => (index + avatars.length) % avatars.length;
  const stickman = avatars.findIndex(([id]) => id === '36');
  const portrait = index => index === stickman && document.documentElement.dataset.theme === 'light'
    ? ['34', 'no', 'Hei!', '●'] : avatars[index];

  function load(index) {
    const image = new Image(438, 753);
    image.alt = '';
    image.draggable = false;
    image.src = path + portrait(index)[0] + '.webp';
    return image;
  }

  function prepareNeighbours() {
    adjacent.clear();
    if (conserveData()) return;
    for (const index of [wrap(shown - 1), wrap(shown + 1)]) {
      adjacent.set(index, load(index));
    }
  }

  async function change(direction) {
    dismiss();
    playSound();
    const index = wrap(requested + direction);
    requested = index;
    if (index === shown) return;
    let image = adjacent.get(index) || load(index);
    try {
      await image.decode();
      if (index === stickman && !image.src.endsWith('/' + portrait(index)[0] + '.webp')) {
        image = load(index);
        await image.decode();
      }
    } catch {
      // Leave the current portrait in place if an asset is unavailable.
      return;
    }
    if (index !== requested || index === shown) return;
    shown = index;
    button.classList.remove('loading', 'in-view');
    dismiss();
    const previous = button.lastElementChild;
    if (reducedMotion.matches || !image.animate) {
      button.replaceChildren(image);
    } else {
      button.append(image);
      previous.animate([{ opacity: getComputedStyle(previous).opacity }, { opacity: 0 }],
        { duration: 155, easing: 'ease-out', fill: 'forwards' }).onfinish = () => previous.remove();
      image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 175, easing: 'ease-out' });
      springIn(image, .91, 2);
    }
    prepareNeighbours();
  }

  let hideTimer;
  function dismiss() {
    clearTimeout(hideTimer);
    bubble.getAnimations?.({ subtree: true }).forEach(animation => animation.cancel());
    bubble.removeAttribute('aria-label');
    bubble.replaceChildren();
  }

  // Serega Gentle, one-shot reveal: github.com/mishanaer/deslop/tree/main/serega
  function reveal(phrase, text) {
    const segmenter = typeof Intl.Segmenter === 'function'
      ? new Intl.Segmenter(bubble.lang, { granularity: 'grapheme' }) : null;
    let order = 0;
    for (const word of text.match(/\S+\s*/gu)) {
      const group = document.createElement('span');
      group.className = 'word';
      phrase.append(group);
      const letters = segmenter ? Array.from(segmenter.segment(word), part => part.segment) : Array.from(word);
      for (const char of letters) {
        const letter = document.createElement('span');
        letter.className = 'letter';
        letter.textContent = char;
        group.append(letter);
        letter.animate([
          { opacity: 0, transform: 'translateY(15px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 500, delay: order++ * 15, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    }
  }

  function greet(withSound = true) {
    dismiss();
    const [, lang, text, mark] = portrait(shown);
    const phrase = document.createElement('span');
    phrase.setAttribute('aria-hidden', 'true');
    bubble.lang = lang;
    bubble.setAttribute('aria-label', text);
    bubble.append(phrase);
    const animate = !reducedMotion.matches && bubble.animate;
    if (mark) {
      const symbol = document.createElement('span');
      symbol.className = 'mark';
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = mark;
      bubble.append(symbol);
      if (animate) symbol.animate([
        { transform: 'scale(.65) rotate(-12deg)', opacity: 0 },
        { transform: 'none', opacity: 1 }
      ], { duration: 280, delay: 150, fill: 'backwards', easing: 'ease-out' });
    }
    if (!animate) {
      phrase.textContent = text;
    } else {
      springIn(bubble, .84, 5);
      bubble.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 135, easing: 'ease-out' });
      reveal(phrase, text);
      bubble.animate([{ opacity: 1 }, { opacity: 0 }],
        { duration: 220, delay: 2780, fill: 'forwards', easing: 'ease-in' });
    }
    hideTimer = setTimeout(dismiss, 3000);
    if (withSound) playSound();
  }

  let press;
  function cancelPress() {
    if (!press) return;
    clearTimeout(press.timer);
    press = null;
    button.classList.remove('is-pressed');
    dismiss();
  }

  button.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    dismiss();
    button.classList.add('is-pressed');
    press = { id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === 'touch' };
    if (press.touch) press.timer = setTimeout(() => greet(false), 500);
  });
  button.addEventListener('pointermove', event => {
    if (press?.id !== event.pointerId || !press.touch) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10) cancelPress();
  });
  button.addEventListener('pointerup', event => {
    if (press?.id !== event.pointerId) return;
    cancelPress();
    const box = button.getBoundingClientRect();
    if (event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom) change(1);
  });
  for (const type of ['pointercancel', 'pointerleave']) {
    button.addEventListener(type, event => {
      if (event.pointerId === press?.id) cancelPress();
    });
  }
  window.addEventListener('blur', cancelPress);
  window.addEventListener('pagehide', cancelPress);
  button.addEventListener('contextmenu', event => {
    event.preventDefault();
    if (!press?.touch && event.pointerType !== 'touch') greet();
  });
  button.addEventListener('click', event => {
    // Pointer releases already advanced once. Keep native keyboard and AT activation.
    if (!event.detail || !window.PointerEvent) change(1);
  });
  document.addEventListener('pointerdown', event => {
    if (press && event.pointerId !== press.id) cancelPress();
    if (!button.contains(event.target)) dismiss();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      cancelPress();
      dismiss();
    }
    if (!event.ctrlKey || event.shiftKey || event.altKey || event.metaKey ||
        event.target.isContentEditable || event.target.matches?.('input, textarea, select')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation(); // Ctrl+arrows should not also change the focused tab.
    change(event.key === 'ArrowLeft' ? -1 : 1);
  }, true);

  // The light and dark drawings share one position in the sequence.
  new MutationObserver(() => {
    if (shown === stickman) {
      dismiss();
      button.replaceChildren(load(shown));
    }
    if (adjacent.has(stickman)) adjacent.set(stickman, load(stickman));
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  prepareNeighbours();
})();
