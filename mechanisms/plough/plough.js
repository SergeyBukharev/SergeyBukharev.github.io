(() => {
  const history = document.querySelector('#history');
  const tabs = [...history.querySelectorAll('.eras button')];
  const scenes = tabs.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const [previous, next] = history.querySelectorAll('.pager button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  function show(index) {
    const direction = Math.sign(index - current);
    current = (index + tabs.length) % tabs.length;
    scenes.forEach((scene, i) => {
      tabs[i].setAttribute('aria-pressed', String(i === current));
      scene.hidden = i !== current;
      scene.getAnimations?.().forEach(animation => animation.cancel());
    });
    document.getElementById('position').value = '0' + (current + 1) + ' / 04';
    if (direction && !motion.matches) {
      scenes[current].animate?.([
        { opacity: .35, transform: 'translateX(' + (18 * direction) + 'px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 320, easing: 'cubic-bezier(.16,.75,.32,1)' });
    }
  }

  tabs.forEach((button, i) => {
    button.onclick = () => show(i);
    button.onkeydown = event => {
      const delta = {ArrowLeft:-1, ArrowRight:1}[event.key];
      if (!delta) return;
      event.preventDefault();
      show(i + delta);
      tabs[current].focus({ preventScroll: true });
    };
  });
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  const stage = history.querySelector('.evolution');
  let start;
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    start = { x:event.clientX, y:event.clientY, id:event.pointerId };
  };
  stage.onpointerup = event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > Math.max(40, Math.abs(event.clientY - start.y) * 1.35)) show(current - Math.sign(dx));
    start = null;
  };
  stage.onpointercancel = stage.onlostpointercapture = () => { start = null; };
  show(0);
  history.querySelector('.eras').hidden = false;
  history.querySelector('.pager').hidden = false;

  const slider = document.getElementById('progress');
  const play = document.getElementById('play');
  const caption = document.getElementById('caption');
  const turf = document.getElementById('turf');
  const knife = document.getElementById('knife');
  const share = document.getElementById('share');
  const arrow = document.getElementById('turn');
  let frame;
  function render(value) {
    const cut = Math.min(1, value / 15);
    const undercut = Math.min(1, Math.max(0, (value - 15) / 20));
    const angle = 180 * Math.max(0, (value - 35) / 65);
    // Roll over the lower corner. After a quarter turn the opposite edge
    // bears the weight, so the pivot rises above the furrow floor.
    const y = 225 + Math.min(0, 85 * Math.cos(angle * Math.PI / 180));
    turf.setAttribute('transform', 'translate(300 ' + y + ') rotate(' + angle + ') translate(-147 -85)');
    knife.setAttribute('stroke-dasharray', '107');
    knife.setAttribute('stroke-dashoffset', 88 * (1 - cut));
    share.setAttribute('stroke-dashoffset', 147 * (1 - undercut));
    arrow.style.opacity = angle ? 0 : .65;
    const text = value < 15 ? 'Нож отделяет пласт от края поля.'
      : value < 35 ? 'Лемех подрезает землю снизу.'
      : value < 99 ? 'Отвал приподнимает пласт и поворачивает его вправо.'
      : 'Дёрн оказался внизу. Слева открылась новая борозда.';
    if (caption.textContent !== text) caption.textContent = text;
    slider.setAttribute('aria-valuetext', Math.round(value) + '%. ' + text);
    slider.value = Math.round(value);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = null;
    play.textContent = motion.matches ? 'Дальше' : slider.value === '100' ? 'Повторить' : 'Запустить';
  }
  play.onclick = () => {
    if (frame) return stop();
    if (motion.matches) {
      render([15,35,67,100].find(value => value > slider.valueAsNumber) || 0);
      return;
    }
    const from = slider.valueAsNumber % 100;
    let beginning;
    play.textContent = 'Пауза';
    function tick(time) {
      beginning ??= time;
      const value = Math.min(100, from + (time - beginning) / 52);
      render(value);
      if (value < 100) frame = requestAnimationFrame(tick);
      else stop();
    }
    frame = requestAnimationFrame(tick);
  };
  slider.oninput = () => { stop(); render(slider.valueAsNumber); };
  motion.addEventListener('change', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  render(0);
  stop();
  document.querySelector('.playback').hidden = false;
})();
