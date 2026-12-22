(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const key = 'portfolio.research.v1';
  const message = $('#message');
  const toast = $('#toast');
  let timer;
  function dismissToast() {
    clearTimeout(timer);
    toast.classList.remove('visible');
  }
  function scheduleDismiss() {
    clearTimeout(timer);
    timer = setTimeout(dismissToast, toast.classList.contains('warning') ? 6500 : 3600);
  }
  function notify(text, warning = false) {
    toast.classList.toggle('warning', warning);
    toast.classList.add('visible');
    message.textContent = text;
    scheduleDismiss();
  }
  $('#toast button').addEventListener('click', dismissToast);
  toast.addEventListener('pointerenter', () => clearTimeout(timer));
  toast.addEventListener('pointerleave', scheduleDismiss);
  toast.addEventListener('focusin', () => clearTimeout(timer));
  toast.addEventListener('focusout', scheduleDismiss);

  const root = document.documentElement;
  const theme = $('#theme');
  function themeLabel() {
    theme.title = root.dataset.theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    theme.setAttribute('aria-label', theme.title);
  }
  themeLabel();
  theme.addEventListener('click', () => {
    const light = root.dataset.theme === 'dark';
    root.dataset.theme = light ? 'light' : 'dark';
    $('meta[name=color-scheme]').content = light ? 'only light' : 'dark';
    $('meta[name=theme-color]').content = light ? '#ffffff' : '#181818';
    try { localStorage.setItem('portfolio.theme', root.dataset.theme); } catch {}
    themeLabel();
  });

  const drawer = $('#drawer');
  const sidebar = $('#sidebar');
  const desktop = matchMedia('(min-width: 60rem)');
  function mountSidebar() {
    if (drawer.open) drawer.close();
    (desktop.matches ? $('#rail') : drawer).append(sidebar);
  }
  mountSidebar();
  desktop.addEventListener('change', mountSidebar);
  $('#menu').addEventListener('click', () => drawer.showModal());

  for (const dialog of all('dialog')) {
    dialog.addEventListener('click', event => {
      if (event.target.closest('[data-close]')) dialog.close();
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }

  const entries = all('.entry[href^="#"]');
  const sections = entries.map(link => $(link.hash));
  let active = entries.findIndex(entry => entry.hasAttribute('aria-current'));
  function highlight() {
    const y = Math.min(innerHeight * .3, 220);
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 2;
    const index = atEnd ? entries.length - 1 :
      Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= y));
    if (active === index) return;
    if (entries[active]) entries[active].removeAttribute('aria-current');
    active = index;
    entries[active].setAttribute('aria-current', 'location');
  }
  let scheduled = false;
  function queueHighlight() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { highlight(); scheduled = false; });
  }
  addEventListener('scroll', queueHighlight, {passive: true});
  addEventListener('resize', queueHighlight);

  function goTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    if (target.matches('details')) target.open = true;
    // Retain the portfolio's return offset without adding every chapter to browser history.
    history.replaceState(history.state, '', '#' + id);
    const focus = target.matches('details') ? target.querySelector('summary') : target;
    if (!focus.hasAttribute('tabindex') && !focus.matches('summary')) focus.tabIndex = -1;
    focus.focus({preventScroll: true});
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    target.scrollIntoView({block: 'start', behavior});
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (event.defaultPrevented || !link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.hash.slice(1);
    if (!document.getElementById(id)) return;
    event.preventDefault();
    link.closest('dialog')?.close();
    goTo(id);
  });

  const checkboxes = all('input[type=checkbox]');
  const fields = all('[data-field]');
  const groups = all('[data-group]');
  const reads = all('[data-read]');
  const method = $('#method');
  const plans = all('[data-plan]');
  const cards = all('[data-strategy]');
  const plan = $('#plan');
  let selected;
  let preview;
  const boxKey = input => Object.entries(input.dataset)[0].join('-');
  function restore() {
    let state;
    try { state = JSON.parse(localStorage.getItem(key)); } catch {}
    if (!state) return;
    const done = new Set(Array.isArray(state.checks) ? state.checks : []);
    checkboxes.forEach(box => { box.checked = done.has(boxKey(box)); });
    fields.forEach(field => {
      const value = state.fields?.[field.dataset.field];
      field.value = typeof value === 'string' ? value : '';
    });
    selected = plans.find(el => el.dataset.plan === state.strategy);
    if ([...method.options].some(o => o.value === state.method)) method.value = state.method;
  }
  const saveWarning = 'Браузер не сохраняет изменения. Скачайте данные до закрытия страницы.';
  let warned = false;
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({
        checks: checkboxes.filter(box => box.checked).map(boxKey),
        fields: Object.fromEntries(fields.map(f => [f.dataset.field, f.value])),
        strategy: selected?.dataset.plan,
        method: method.value
      }));
      return true;
    } catch {
      if (!warned) notify(saveWarning, true);
      warned = true;
      return false;
    }
  }
  function updateProgress() {
    const count = reads.filter(box => box.checked).length;
    $('#read-count').textContent = count + ' / ' + reads.length;
    $('#read-bar').value = count;
    for (const box of reads) {
      $('#sidebar a[href="#s' + box.dataset.read + '"]').classList.toggle('is-read', box.checked);
    }
    const next = reads.find(box => !box.checked);
    $('#begin').href = next ? '#s' + next.dataset.read : '#brief';
    $('#begin span').textContent = !next ? 'Перейти к брифу' : count ? 'Продолжить чтение' : 'Начать чтение';

    let completed = 0, total = 0;
    for (const group of groups) {
      const excluded = !!group.querySelector('[data-skip]')?.checked;
      group.toggleAttribute('data-excluded', excluded);
      const items = [...group.querySelectorAll('[data-task]')];
      const done = items.filter(input => input.checked).length;
      items.forEach(input => { input.disabled = excluded; });
      group.querySelector('[data-total]').textContent = excluded ? 'Исключён' : done + ' / ' + items.length;
      if (excluded) continue;
      completed += done;
      total += items.length;
    }
    $('#task-count').textContent = completed + ' / ' + total;
    $('#task-bar').max = total;
    $('#task-bar').value = completed;
  }
  checkboxes.forEach(box => box.addEventListener('change', () => {
    updateProgress();
    save();
  }));
  fields.forEach(field => field.addEventListener('input', () => {
    $('#brief-status').textContent = save() ? 'Черновик сохранён в этом браузере.' : saveWarning;
  }));

  // Keep the select as the single source for search, strategy links and saved choices.
  const picker = $('#method-picker');
  const trigger = $('#method-trigger');
  const menu = $('#method-menu');
  const sheet = $('#method-sheet');
  const compact = matchMedia('(max-width: 39.99rem), (max-height: 30rem)');
  const options = [...method.options].map((option, index) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.tabIndex = -1;
    row.setAttribute('role', 'option');
    row.textContent = option.label;
    row.addEventListener('click', () => {
      method.selectedIndex = index;
      method.dispatchEvent(new Event('change', {bubbles: true}));
      closePicker();
    });
    menu.append(row);
    return row;
  });

  function updateMethod() {
    $('#method-caption').textContent = method.selectedOptions[0].label;
    options.forEach((row, i) => row.setAttribute('aria-selected', i === method.selectedIndex));
    for (const el of all('[data-method]')) el.hidden = el.dataset.method !== method.value;
  }
  method.addEventListener('change', () => { updateMethod(); save(); });

  function positionMenu() {
    if (menu.hidden || sheet.open) return;
    const rect = trigger.getBoundingClientRect();
    const top = $('.topbar').getBoundingClientRect().bottom;
    if (rect.bottom < top || rect.top > innerHeight) return closePicker(false);
    const below = innerHeight - rect.bottom - 20;
    const above = rect.top - top - 20;
    const flip = below < menu.scrollHeight + 2 && above > below;
    menu.classList.toggle('above', flip);
    menu.style.setProperty('--room', Math.max(0, flip ? above : below) + 'px');
  }
  function focusOption(index) {
    const row = options[index];
    options.forEach(item => { item.tabIndex = item === row ? 0 : -1; });
    row.focus({preventScroll: true});
    // Scroll just the options. Moving the document would detach the menu from its field.
    const item = row.getBoundingClientRect();
    const box = menu.getBoundingClientRect();
    if (item.top < box.top + 8) menu.scrollTop -= box.top + 8 - item.top;
    else if (item.bottom > box.bottom - 8) menu.scrollTop += item.bottom - box.bottom + 8;
  }
  function openPicker(index = method.selectedIndex) {
    prefix = '';
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (compact.matches) sheet.showModal();
    else positionMenu();
    focusOption(index);
  }
  function closePicker(restoreFocus = true) {
    if (menu.hidden) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (sheet.open) sheet.close();
    if (restoreFocus) trigger.focus({preventScroll: true});
  }
  function mountPicker() {
    closePicker(false);
    (compact.matches ? sheet : picker).append(menu);
    menu.setAttribute('aria-labelledby', compact.matches ? 'method-title' : 'method-label');
    trigger.setAttribute('aria-haspopup', compact.matches ? 'dialog' : 'listbox');
    trigger.setAttribute('aria-controls', compact.matches ? sheet.id : menu.id);
  }
  mountPicker();
  compact.addEventListener('change', mountPicker);
  method.hidden = true;
  trigger.hidden = false;
  $('#method-label').htmlFor = trigger.id;
  trigger.addEventListener('click', () => menu.hidden ? openPicker() : closePicker());
  trigger.addEventListener('keydown', event => {
    if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
    event.preventDefault();
    root.classList.remove('hide-focus-ring');
    openPicker(event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : method.selectedIndex);
  });
  let prefix = '', lastType = 0;
  menu.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const current = options.indexOf(event.target);
    const last = options.length - 1;
    const keys = {ArrowDown: Math.min(current + 1, last), ArrowUp: Math.max(current - 1, 0), Home: 0, End: last};
    if (event.key === 'Escape' || (!sheet.open && event.key === 'Tab' && event.shiftKey)) {
      event.preventDefault();
      closePicker();
    } else if (event.key in keys) {
      event.preventDefault();
      root.classList.remove('hide-focus-ring');
      focusOption(keys[event.key]);
    } else if (event.key.length === 1 && /\p{L}/u.test(event.key)) {
      root.classList.remove('hide-focus-ring');
      const now = performance.now();
      prefix = (now - lastType < 650 ? prefix : '') + event.key.toLowerCase();
      lastType = now;
      const match = options.findIndex(row => row.textContent.toLowerCase().startsWith(prefix));
      if (match >= 0) focusOption(match);
    }
  });
  sheet.addEventListener('close', () => { if (!sheet.open) closePicker(); });
  document.addEventListener('pointerdown', event => {
    if (!sheet.open && !picker.contains(event.target)) closePicker(false);
  });
  document.addEventListener('focusin', event => {
    if (!sheet.open && !menu.contains(event.target) && event.target !== trigger) closePicker(false);
  });
  addEventListener('scroll', positionMenu, {passive: true});
  addEventListener('resize', positionMenu);
  addEventListener('pagehide', () => closePicker(false));

  function showPlan(article) {
    preview = article;
    plans.forEach(item => { item.hidden = item !== article; });
    $('#plan-title').textContent = 'Стратегия ' + (plans.indexOf(article) + 1) + ' из ' + plans.length;
    $('#apply-strategy').lastChild.textContent = article === selected ? 'К моему брифу' :
      selected ? 'Сменить стратегию' : 'Добавить в бриф';
    plan.showModal();
    plan.scrollTop = 0;
  }
  function updateSelection() {
    const box = $('#brief-selection');
    box.hidden = !selected;
    $('#choose-strategy').textContent = selected ? 'Выбрать другую стратегию' : 'Выбрать стратегию';
    cards.forEach(card => {
      const current = card.dataset.strategy === selected?.dataset.plan;
      card.classList.toggle('chosen', current);
      if (current) card.setAttribute('aria-description', 'Выбрано для брифа');
      else card.removeAttribute('aria-description');
    });
    if (!selected) return;
    box.querySelector('strong').textContent = selected.querySelector('h2').textContent;
    box.querySelector('p').textContent = selected.querySelector('dd').textContent;
  }
  cards.forEach(card => card.addEventListener('click', () =>
    showPlan(plans.find(item => item.dataset.plan === card.dataset.strategy))));
  $('#apply-strategy').addEventListener('click', () => {
    selected = preview;
    plan.close();
    updateSelection();
    save();
    goTo('brief');
  });
  $('#remove-strategy').addEventListener('click', () => {
    selected = null;
    updateSelection();
    save();
    $('#choose-strategy').focus({preventScroll: true});
  });
  $('#reopen').addEventListener('click', () => showPlan(selected));
  $('#plan-method').addEventListener('click', () => {
    method.value = preview.dataset.suggest;
    updateMethod();
    save();
    plan.close();
    goTo('method-tool');
  });

  const feedback = {
    past: 'Верно. Человек вспомнит конкретное событие и сам назовёт важные детали.',
    forecast: 'Здесь нужно предсказать будущее. Спросите о последнем опыте работы с интерфейсом.',
    leading: 'Вопрос уже содержит желательный ответ. Попробуйте спросить, на что ушло больше всего времени.'
  };
  $('#quiz').addEventListener('change', event => {
    $('#quiz-result').textContent = feedback[event.target.value];
  });
  $('#rite').addEventListener('change', event => {
    const step = Number(event.target.value);
    $('#discount > b').hidden = step >= 2;
    $('#discount > div').hidden = step < 2;
    all('.step-info > div').forEach((el, i) => { el.hidden = i !== step; });
  });

  function download(filename, lines) {
    const file = new Blob([lines.join('\n')], {type:'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    link.download = filename;
    link.href = URL.createObjectURL(file);
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  $('#export').addEventListener('click', () => {
    const lines = ['Бриф исследования', ''];
    if (selected) {
      lines.push('Стратегия', selected.querySelector('h2').textContent, '');
      for (const term of selected.querySelectorAll('dt')) {
        lines.push(term.textContent, term.nextElementSibling.textContent, '');
      }
    }
    for (const field of fields) {
      lines.push(field.labels[0].firstChild.textContent.trim(), field.value.trim() || '—', '');
    }
    download('research-brief.txt', lines);
  });
  $('#research-export').addEventListener('click', () => {
    const lines = ['Чек-листы исследования', 'Выполнено ' + $('#task-count').textContent];
    for (const group of groups) {
      const title = group.querySelector('strong').textContent;
      if (group.hasAttribute('data-excluded')) {
        lines.push('', title + ' (исключён)');
        continue;
      }
      lines.push('', title);
      for (const item of group.querySelectorAll('[data-task]')) {
        lines.push((item.checked ? '[x] ' : '[ ] ') + item.labels[0].textContent.trim());
      }
    }
    download('research-checklists.txt', lines);
  });

  const confirm = $('#confirm');
  function resetDialog(brief) {
    $('#confirm-title').textContent = brief ? 'Очистить бриф?' : 'Сбросить отметки?';
    $('#confirm-info').textContent = brief
      ? 'Удалятся выбранная стратегия и записи в шести полях. Отметки в главах и чек-листах сохранятся.'
      : 'Во всех восьми чек-листах исчезнут отметки и исключения. Бриф и прогресс чтения сохранятся.';
    $('[data-confirm]').textContent = brief ? 'Очистить' : 'Сбросить';
    confirm.returnValue = '';
    confirm.addEventListener('close', () => {
      if (confirm.returnValue !== 'confirm') return;
      if (brief) {
        fields.forEach(f => { f.value = ''; });
        selected = null;
        updateSelection();
        $('#brief-status').textContent = 'Черновик хранится только в этом браузере.';
      } else {
        all('[data-task], [data-skip]').forEach(box => { box.checked = false; });
        updateProgress();
      }
      if (save()) notify(brief ? 'Бриф очищен' : 'Отметки сброшены');
    }, {once: true});
    confirm.showModal();
  }
  $('#reset').addEventListener('click', () => resetDialog(true));
  $('#research-reset').addEventListener('click', () => resetDialog(false));

  const finder = $('#finder');
  const query = $('#query');
  const results = $('#results');
  const normalize = s => s.toLowerCase().replaceAll('ё','е').replaceAll('\u00a0',' ');
  function clean(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const words = [];
    while (walker.nextNode()) words.push(walker.currentNode.data);
    return words.join(' ').replace(/\s+/g, ' ').trim();
  }
  const index = sections.map(section => {
    const head = section.querySelector('h1, h2');
    const title = section.id === 'start' ? 'Введение' : clean(head);
    const text = section.id === 's8' ? clean(section.querySelector('.lead')) :
      [...section.querySelectorAll('p, li, th, td, h3, label, strong, .route-name, .route-sub')]
        .filter(el => !el.closest('#method-tool')).map(clean).join(' ');
    return {title, text: title + ' ' + text, id: section.id};
  });
  for (const item of all('[data-method]')) {
    const title = 'Метод · ' + clean(item.querySelector('strong'));
    const choice = item.dataset.method;
    const text = clean(method.querySelector('[value="' + choice + '"]')) + ' ' + clean(item);
    index.push({title, text, id: 'method-tool', choice});
  }
  for (const group of groups) {
    const title = 'Чек-лист · ' + clean(group.querySelector('strong'));
    index.push({title, text: title + ' ' + clean(group.querySelector('.task-list')), id: group.id});
  }
  for (const article of plans) {
    index.push({title:'Стратегия · ' + clean(article.querySelector('h2')), text:clean(article), id:'strategies', article});
  }
  function renderSearch() {
    const q = normalize(query.value.trim());
    const found = q ? index.filter(item => normalize(item.text).includes(q)) : index.slice(1);
    results.replaceChildren();
    $('#match-count').textContent = q ? (found.length ? 'Найдено разделов — ' + found.length : 'Совпадений нет. Попробуйте другое слово.') : 'Быстрый переход';
    for (const {title,text,id,article,choice} of found) {
      const link = document.createElement('a');
      link.href = '#' + id;
      link.textContent = title;
      if (q) {
        const pos = normalize(text).indexOf(q);
        const snippet = document.createElement('span');
        const mark = document.createElement('mark');
        mark.textContent = text.slice(pos, pos + q.length);
        snippet.append((pos > 36 ? '…' : '') + text.slice(Math.max(0, pos - 36), pos), mark,
          text.slice(pos + q.length, pos + q.length + 72) + (text.length > pos + q.length + 72 ? '…' : ''));
        link.append(snippet);
      }
      if (choice) link.addEventListener('click', () => {
        method.value = choice;
        updateMethod();
        save();
      });
      if (article) link.addEventListener('click', event => {
        event.preventDefault();
        finder.close();
        showPlan(article);
      });
      results.append(link);
    }
    results.scrollTop = 0;
  }
  function search() {
    if (drawer.open) drawer.close();
    query.value = '';
    renderSearch();
    finder.showModal();
    query.focus();
  }
  all('[data-search]').forEach(button => button.addEventListener('click', search));
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $('.search-trigger kbd').textContent = '⌘ K';
  document.addEventListener('keydown', event => {
    if ($('dialog[open]')) return;
    if (((event.ctrlKey || event.metaKey) && event.code === 'KeyK') ||
        (event.key === '/' && !event.target.matches('input, textarea, select'))) {
      event.preventDefault();
      search();
    }
  });
  query.addEventListener('input', renderSearch);
  finder.addEventListener('keydown', e => {
    const links = [...results.children];
    if (!links.length) return;
    if (e.key === 'Enter' && e.target === query) {
      e.preventDefault();
      links[0].click();
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = links.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
    (next < 0 || next >= links.length ? query : links[next]).focus();
  });

  restore();
  updateSelection();
  updateProgress();
  updateMethod();
  const fragment = document.getElementById(location.hash.slice(1));
  if (fragment?.matches('details')) fragment.open = true;
  highlight();
})();
