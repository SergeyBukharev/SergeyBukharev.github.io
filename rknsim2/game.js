import { createYard } from './yard.js?v=e4a5d39f';
import { Game, upgrades, planets, milestone, MEGA_UNLOCK, EMPLOYEE_GOAL, boosts, awardKeys } from './engine.js?v=72784da3';

const $ = id => document.getElementById(id);
const root = document.documentElement;
const keys = Object.keys(upgrades);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const lunarKeys = keys.filter(key => upgrades[key].group === 'lunar');
const lunarLevels = lunarKeys.reduce((n,key) => n + upgrades[key].price.length, 0);
const winterTarget = keys.filter(key => upgrades[key].group !== 'lunar').reduce((sum, key) =>
  sum + upgrades[key].price.reduce((a,b) => a+b, 0), 0);
const art = key => lunarKeys.includes(key) || key === 'moon' || key === 'lunar-medal'
  ? '/rknsim2/' + key + '.svg' : '/rknsim/art/' + key + '.webp';

const saveKey = 'rknsim.v2';
const maxAway = 4 * 60 * 60 * 1000;
const labels = {
  power: ['Сила бана', 'Ban power'],
  auto: ['Автобан', 'Auto-ban'],
  combo: ['Комбо', 'Combo'],
  server: ['Серверная', 'Server room'],
  satellite: ['Спутник', 'Satellite'],
  squads: ['Анти KVN отряды', 'Anti-KVN squads'],
  turbo: ['Турбоклик', 'Turbo click'],
  network: ['Нейросеть', 'Neural net'],
  pulse: ['Импульс', 'Pulse'],
  mars: ['Марс', 'Mars'],
  saturn: ['Сатурн', 'Saturn'],
  neptune: ['Нептун', 'Neptune'],
  automod: ['Автомод', 'AutoMod'],
  timeout: ['Тайм-аут', 'Timeout'],
  raid: ['Антирейд', 'Raid shield'],
  registry: ['Реестр банов', 'Shared ban list']
};
const awards = {
  first: ['power', 'Первый бан', 'First ban', 'Забанить впервые', 'Make your first ban'],
  auto: ['auto', 'На автопилоте', 'Autopilot', 'Купить автобан', 'Buy auto-ban'],
  mega: ['turbo', 'Полмиллиона', 'Half a million', 'Набрать 500 K банов', 'Reach 500 K bans'],
  double: ['runet', 'Двойной сбой', 'Double outage', 'Включить оба буста одновременно', 'Run both boosts at once'],
  mars: ['mars', 'Красная планета', 'Red planet', 'Построить базу на Марсе', 'Build a base on Mars'],
  employee: ['trophy', 'Сотрудник месяца', 'Employee of the Month'],
  solar: ['saturn', 'Межпланетная сеть', 'Planetary network', 'Построить все три базы', 'Build all three bases'],
  protocol: ['protocol', 'Второе дыхание', 'Second wind', 'Начать заново с бонусом ×2', 'Restart with a ×2 bonus'],
  banmaster: ['banmaster', 'BANMASTER', 'BANMASTER', 'Прокачать всё во дворе и открыть Луну', 'Max out the yard to unlock the Moon'],
  landing: ['moon', 'Высадка', 'Touchdown', 'Открыть лунную базу', 'Reach the Moon base'],
  intercept: ['raid', 'Отбой тревоги', 'All clear', 'Активировать «Антирейд» пятым кликом', 'Trigger the raid shield on the fifth click'],
  nightshift: ['automod', 'Ночная смена', 'Night shift', 'Прокачать «Автомод» до конца', 'Max out AutoMod'],
  sync: ['registry', 'Общий список', 'In sync', 'Связать реестром все три планеты', 'Connect all three planets to the ban list'],
  lunarMaster: ['lunar-medal', 'Лунный маршал', 'Lunar marshal', 'На Луне прокачать всё до максимума', 'Max out every upgrade on the Moon']
};
const awardTitle = key => tr(awards[key][1], awards[key][2]);
const translations = [...document.querySelectorAll('[data-en], [data-label]')].map(el => {
  const attr = el.hasAttribute('data-label') ? 'ariaLabel' : 'textContent';
  return { el, attr, ru: el[attr], en: el.dataset.en || el.dataset.label };
});
const tr = (ru, en) => root.lang === 'en' ? en : ru;
const formats = Object.fromEntries(['ru','en'].map(lang =>
  [lang, new Intl.NumberFormat(lang, {maximumFractionDigits:4})]));
const fmt = n => formats[root.lang].format(n);
const compactFrom = 100_000;
function compact(n, mode = 'default') {
  const arcade = mode === 'score';
  // The arcade font has a period, but no comma or non-breaking space.
  if (n < compactFrom) return arcade ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : fmt(n);
  let unit = 1000, suffix = 'K';
  while (n >= unit * 1000) {
    unit *= 1000;
    suffix += 'K';
  }
  // Never overstate the available balance or understate the amount still needed.
  const round = mode === 'shortfall' ? Math.ceil : Math.floor;
  const amount = round(n / (unit / 100)) / 100;
  if (amount === 1000) return '1 K' + suffix;
  return arcade ? amount + ' ' + suffix : fmt(amount) + ' ' + suffix;
}

function showAmount(el, n) {
  const label = compact(n, el === score ? 'score' : 'default');
  if (n >= compactFrom) el.title = fmt(n);
  else el.removeAttribute('title');
  if (el.textContent === label) return;
  el.textContent = label;
  if (el === score) {
    // Reserve room for two fractional digits to keep the font size stable between ticks.
    const [number, unit] = label.split(' ');
    const places = n < compactFrom ? String(n).length : number.split('.')[0].length + unit.length + 3;
    score.style.setProperty('--score-limit', 80 / places + 'vw');
  }
}
const shortage = amount => tr('Не хватает ' + amount, 'Need ' + amount + ' more');
const banForms = {one: 'бан', few: 'бана', many: 'банов'};
const plural = new Intl.PluralRules('ru');
function roundLabel(count) {
  const noun = count >= compactFrom ? banForms.many : banForms[plural.select(count)];
  return tr(noun + ' за раунд', count === 1 ? 'ban this round' : 'bans this round');
}

let storageOK = true;
let previous;
try { previous = JSON.parse(localStorage.getItem(saveKey)); } catch { /* Fresh session. */ }
let game = new Game(previous?.game);
let yard;
let announced = game.awards.length;
let viewed = Number.isInteger(previous?.viewed) ? Math.max(0, Math.min(announced, previous.viewed)) : 0;
let soundOn = previous?.sound !== false;
let lastTick = Number.isSafeInteger(previous?.time) ? previous.time : Date.now();
let lastSave = lastTick;
let dirty = false;

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify({game, sound:soundOn, time:lastTick, viewed}));
    lastSave = Date.now();
    dirty = false;
  } catch {
    storageOK = false;
  }
}

function advance() {
  const now = Date.now();
  const elapsed = Math.min(maxAway, Math.max(0, now - lastTick));
  lastTick = now;
  const gained = game.tick(elapsed);
  if (gained > 0) dirty = true;
  return gained;
}

// Short square-wave notes. Create the audio context only on a user's gesture.
let context;
function tone(notes) {
  if (!soundOn) return;
  try {
    context ||= new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') context.resume().catch(() => {});
    for (const [i, freq] of notes.entries()) {
      const osc = context.createOscillator();
      const amp = context.createGain();
      const t = context.currentTime + i * .054;
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * .96, t + .075);
      amp.gain.setValueAtTime(0, t);
      amp.gain.linearRampToValueAtTime(.025, t + .005);
      amp.gain.exponentialRampToValueAtTime(.0001, t + .09);
      osc.connect(amp).connect(context.destination);
      osc.start(t);
      osc.stop(t + .1);
    }
  } catch { /* Audio is optional. */ }
}

const shop = $('shop');
const settings = $('settings');
const collection = $('achievements');
const effects = $('boosts');
const victory = $('victory');
const dialogs = [shop, settings, collection, effects, victory];
const openDialog = () => dialogs.find(pane => pane.open);
const ban = $('ban');
const score = $('score');
const rates = document.querySelector('.rates');
const cap = ban.querySelector('.cap');
const badge = $('open-shop').querySelector('.badge');
const gains = document.querySelector('.gains');
const meter = $('combo-meter');
const rows = {};
const tabs = [...shop.querySelectorAll('[role="tab"]')];
const shelves = shop.querySelector('.shelves');
const groupOf = key => upgrades[key].group || 'basic';
const mega = keys.filter(key => groupOf(key) === 'mega');
const megaLevels = mega.reduce((sum, key) => sum + upgrades[key].price.length, 0);
let activeGroup = 'basic';
let keyboardShift = false;
let lastTotal = game.total;
let noteTimer;
let shopTimer;
let scoreAnim;
let capAnim;

function notice(message, award = false) {
  clearTimeout(noteTimer);
  $('notice').classList.toggle('award', award);
  $('notice').textContent = message;
  noteTimer = setTimeout(() => { $('notice').textContent = ''; }, 2200);
}
const roundTarget = (count, format = compact) => format(count) + ' ' + roundLabel(count);
function goal() {
  if (game.remainingLevels === 1) {
    return game.lunar
      ? tr('Последняя покупка · Лунный маршал и новый раунд', 'Last purchase · Lunar marshal and a new round')
      : tr('Последняя покупка · BANMASTER и полёт на Луну', 'Last purchase · BANMASTER and launch to the Moon');
  }
  if (game.lunar && activeGroup === 'lunar') {
    return tr('До звания «Лунный маршал» · ', 'Levels to Lunar marshal · ') + game.remainingLevels;
  }
  if (game.total < MEGA_UNLOCK) {
    return tr('Мегаулучшения · ', 'Mega upgrades · ') + roundTarget(MEGA_UNLOCK);
  }
  const next = planets.find(key => !game.unlocked(key));
  if (next) return tr(...labels[next]) + ' · ' + roundTarget(milestone(next));
  if (!game.lunar) return tr('До полёта на Луну · ', 'Levels to the Moon · ') + game.remainingLevels;
  return tr('Покупки уменьшают только баланс.', 'Purchases only reduce your balance.');
}

function shopNote(text) {
  clearTimeout(shopTimer);
  $('shop-note').textContent = text || goal();
  if (text) shopTimer = setTimeout(() => shopNote(), 2700);
}

function selectTab(tab) {
  activeGroup = tab.getAttribute('aria-controls');
  for (const item of tabs) {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    $(item.getAttribute('aria-controls')).hidden = !active;
  }
  shelves.scrollTop = 0;
  shopNote();
  updateItems();
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const visible = tabs.filter(item => !item.hidden);
    const i = visible.indexOf(tab);
    const next = {ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: visible.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = visible[(next + visible.length) % visible.length];
    selectTab(target);
    target.focus({preventScroll:true});
  });
}

for (const key of keys) {
  const li = document.createElement('li');
  const button = document.createElement('button');
  button.className = 'item';
  button.type = 'button';
  button.dataset.upgrade = key;
  button.innerHTML = '<img loading="lazy" width="40" height="40" alt=""><span><b></b><span class="detail"></span><span class="shortfall"></span></span>' +
    '<span class="price"><svg aria-hidden="true"><use href="#lock"/></svg><span></span></span>';
  button.querySelector('img').src = art(key);
  if (key === 'squads') {
    const timer = document.createElement('span');
    timer.id = 'radio-time';
    button.querySelector('.detail').after(timer);
  }
  button.addEventListener('click', () => purchase(key));
  li.append(button);
  $(groupOf(key)).querySelector('.items').append(li);
  rows[key] = {
    button,
    title: button.querySelector('b'),
    detail: button.querySelector('.detail'),
    shortfall: button.querySelector('.shortfall'),
    padlock: button.querySelector('svg'),
    amount: button.querySelector('.price span')
  };
}

function describe(key, level) {
  const [current, next] = upgrades[key].effect.slice(level);
  const change = (factor = 1, prefix = '') => prefix + compact(current * factor) +
    (next === undefined ? '' : ' → ' + prefix + compact(next * factor));
  if (key === 'power') return change(game.clickMultiplier) + tr(' за клик', ' per click');
  if (key === 'combo') return tr('Каждый 5-й клик ', 'Every 5th click ') + '×' + (next ?? current);
  if (key === 'satellite') return tr('Все баны ', 'All bans ') + change(1, '×');
  if (key === 'squads') {
    if (!level) return tr('1 бан каждые ', '1 ban every ') + next + tr(' сек.', 's');
    if (!next) return tr('1 бан в секунду', '1 ban per second');
    return tr('Интервал ', 'Interval ') + change() + tr(' сек.', 's');
  }
  if (key === 'turbo') return tr('Сила клика ', 'Click power ') + change(1, '×');
  if (key === 'network') return tr('Автобан и базы ', 'Auto + bases ') + change(1, '×');
  if (key === 'pulse') return tr('Каждый 5-й клик +', 'Every 5th click adds ') +
    (next ?? current) + tr(' сек. автобана', 's of auto-bans');
  if (key === 'raid') return tr('Каждый 5-й клик ещё ×', 'Every 5th click gets another ×') + (next ?? current);
  if (key === 'timeout') return tr('5-й клик · перезарядка бустов −', '5th click · cooldown −') +
    (next ?? current) + tr(' сек.', 's');
  if (key === 'registry') {
    const factor = n => '×' + (1 + n * game.baseCount);
    return tr('Доход баз ', 'Base income ') + factor(current) + (next ? ' → ' + factor(next) : '');
  }
  if (groupOf(key) === 'bases') {
    if (!level) {
      return '+' + compact(game.newBaseGain(key)) + tr(' в сек.', ' per sec');
    }
    return change(game.baseMultiplier) + tr(' в сек.', ' per sec');
  }
  return change(game.autoMultiplier) + tr(' в сек.', ' per sec');
}

function updateScene() {
  if (activeGroup === 'mega') {
    const unlocked = game.total >= MEGA_UNLOCK;
    const current = unlocked ? mega.reduce((sum, key) => sum + game.levels[key], 0) : game.total;
    const target = unlocked ? megaLevels : MEGA_UNLOCK;
    $('mega-status').textContent = (unlocked ? tr('Уровни ', 'Levels ') : '') + compact(current) + ' / ' + compact(target);
    $('mega-progress').max = target;
    $('mega-progress').value = current;
  }
  if (activeGroup === 'bases') {
    const built = game.baseCount;
    $('base-count').textContent = built + ' / ' + planets.length;
    $('base-rate').textContent = '+' + compact(game.baseRate) + tr(' в сек.', ' per sec');
    $('base-progress').max = planets.length;
    $('base-progress').value = built;
  }
  if (activeGroup === 'lunar') {
    const levels = lunarKeys.reduce((sum,key) => sum + game.levels[key], 0);
    $('lunar-status').textContent = tr('Уровни ', 'Levels ') + levels + ' / ' + lunarLevels;
    $('lunar-progress').max = lunarLevels;
    $('lunar-progress').value = levels;
  }
}

function updateItems() {
  showAmount($('balance'), game.balance);
  showAmount($('shop-total'), game.total);
  updateScene();
  if (activeGroup === 'mega') {
    $('radio-time').textContent = game.radioInterval > 1000
      ? tr('До бана ', 'Next ban in ') + clock(game.radioInterval - game.radioElapsed) : '';
  }
  const available = new Set(keys.filter(key => game.canBuy(key)).map(groupOf));
  for (const tab of tabs) tab.classList.toggle('ready', available.has(tab.getAttribute('aria-controls')));
  for (const key of keys) {
    const group = groupOf(key);
    if (group !== activeGroup) continue;
    const {button,title,detail,shortfall,padlock,amount} = rows[key];
    const price = game.price(key);
    const locked = !game.unlocked(key);
    const ready = game.canBuy(key);
    const level = game.levels[key];
    const needsBase = key === 'registry' && !game.baseCount && game.total >= milestone(key);
    const state = [root.lang, level, locked, ready, game.autoMultiplier, game.clickMultiplier,
      game.baseCount, game.levels.registry, game.baseRate].join('/');
    const missing = !locked && !ready && price !== null ? price - game.balance : 0;
    if (rows[key].state === state && rows[key].missing === missing) continue;
    // Passive income can change the shortfall several times a second.
    if (rows[key].state !== state) {
      rows[key].state = state;
      title.textContent = tr(...labels[key]) + (level && group !== 'basic' ? ' · ' + level + '/' + upgrades[key].price.length : '');
      detail.textContent = needsBase ? tr('Постройте базу на любой планете', 'Build a base on any planet') : locked && group !== 'mega'
        ? roundTarget(milestone(key))
        : describe(key, level);
      button.classList.toggle('locked', locked);
      button.classList.toggle('maxed', price === null);
      button.disabled = !ready;
      button.setAttribute('aria-disabled', String(!ready));
      padlock.style.display = locked ? '' : 'none';
      amount.textContent = price === null ? tr('Макс.', 'Max') : compact(price);
    }
    rows[key].missing = missing;
    shortfall.textContent = missing ? shortage(compact(missing, 'shortfall')) : '';
    const priceText = price === null ? amount.textContent : tr('Цена ', 'Price ') + fmt(price);
    const reason = needsBase ? detail.textContent : locked ? tr('Для открытия нужно ', 'Unlocks at ') + roundTarget(milestone(key), fmt) :
      missing ? shortage(fmt(missing)) : '';
    if (missing >= compactFrom) button.title = reason;
    else button.removeAttribute('title');
    button.setAttribute('aria-label', [title.textContent, locked && group !== 'mega' ? '' : detail.textContent,
      priceText, reason].filter(Boolean).join('. '));
  }
}

function purchase(key) {
  advance();
  const price = game.price(key);
  const finalPurchase = game.remainingLevels === 1;
  const fromMoon = game.lunar;
  if (game.buy(key)) {
    if (finalPurchase) {
      shop.close();
      updateLocation();
      selectTab($('tab-lunar'));
      save();
      $('victory-heading').textContent = fromMoon ? awardTitle('lunarMaster') : 'BANMASTER';
      victory.querySelector('img').src = art(fromMoon ? 'lunar-medal' : 'banmaster');
      $('victory-story').textContent = fromMoon
        ? tr('Лунная база укомплектована. Новый протокол KVN запускает следующую смену на Луне.',
             'Moon base complete. A new KVN protocol starts your next shift on the Moon.')
        : tr('Лунная база открыта! Во вкладке «Луна» четыре новых модуля. Доставка улучшений с Земли увеличивает их цену в 4 раза.',
             'Moon base unlocked! Find four new modules in the Moon tab. Shipping upgrades from Earth quadruples their price.');
      victory.querySelector('.close').textContent = fromMoon ? tr('Продолжить','Continue') : tr('На Луну','To the Moon');
      $('victory-bonus').textContent = tr('Постоянный доход ×', 'Permanent earnings ×') + game.permanent;
      toggleDialog(victory);
      return;
    }
    const built = groupOf(key) === 'bases' && game.levels[key] === 1;
    tone(built ? [392, 523, 659, 784, 1047] : [523, 659, 784]);
    shopNote(game.remainingLevels === 1 ? '' : tr(...labels[key]) + (built ? tr(' · База построена!', ' · Base built!') :
      tr(' · Уровень ', ' · Level ') + game.levels[key]));
    if (!reduced.matches && key !== 'squads') rows[key].button.querySelector('img').animate(
      [{ transform:'translateY(0)' }, { transform:'translateY(-6px)' }, { transform:'translateY(0)' }],
      { duration:280, easing:'ease-out' });
    save();
  } else if (price !== null) {
    shopNote(game.unlocked(key)
      ? tr('Для покупки не хватает ', 'Still needed to buy · ') + compact(price - game.balance, 'shortfall')
      : tr('До открытия осталось ', 'Still needed to unlock · ') + compact(milestone(key) - game.total, 'shortfall'));
  } else {
    shopNote(tr('Достигнут максимальный уровень.', 'Maximum level reached.'));
  }
  render();
}

function showAwards() {
  $('award-count').textContent = game.awards.length + '/' + awardKeys.length;
  const earned = game.awards.includes('employee');
  collection.querySelector('.scene').classList.toggle('earned', earned);
  $('employee-meter').max = EMPLOYEE_GOAL;
  $('employee-meter').value = earned ? EMPLOYEE_GOAL : game.total;
  $('employee-status').textContent = earned
    ? tr('Получено · ', 'Earned · ') + compact(EMPLOYEE_GOAL) + tr(' банов', ' bans')
    : compact(game.total) + ' / ' + compact(EMPLOYEE_GOAL);
  if (viewed !== game.awards.length) {
    viewed = game.awards.length;
    save();
  }
  const list = $('award-list');
  const state = root.lang + game.awards.join('/');
  if (list.dataset.state === state) return;
  list.dataset.state = state;
  list.replaceChildren();
  // Earned awards first, then the goals still to reach.
  const ordered = [...game.awards].reverse().concat(awardKeys.filter(key => !game.awards.includes(key)));
  for (const key of ordered) {
    if (key === 'employee') continue;
    const [icon,,,ru,en] = awards[key];
    const row = document.createElement('li');
    const has = game.awards.includes(key);
    row.dataset.award = key;
    row.className = has ? 'item earned' : 'item locked';
    row.innerHTML = '<img width="40" height="40" alt=""><span><b></b><span class="detail"></span></span>' +
      '<span class="medal" role="img">' + (has ? '✓' : '<svg aria-hidden="true"><use href="#lock"/></svg>') + '</span>';
    row.querySelector('img').src = art(icon);
    row.querySelector('b').textContent = awardTitle(key);
    row.querySelector('.detail').textContent = tr(ru, en);
    row.querySelector('.medal').setAttribute('aria-label', has ? tr('Получено', 'Earned') : tr('Закрыто', 'Locked'));
    list.append(row);
  }
}

const clock = ms => {
  const seconds = Math.ceil(ms / 1000);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
};

function updateBoosts() {
  const active = Object.keys(boosts).map(key => game.activeMs(key)).filter(Boolean);
  $('boost-timer').hidden = !active.length;
  $('boost-timer').textContent = active.length ? clock(Math.min(...active)) : '';
  $('open-boosts').classList.toggle('running', active.length > 0);
  $('factor').hidden = !game.protocol;
  $('factor').textContent = game.protocol ? '×' + game.permanent : '';
  $('power').classList.toggle('boost', keyboardShift || game.activeMs('dns') > 0);
  $('rate').classList.toggle('boost', game.activeMs('runet') > 0);
  if (!effects.open) return;
  for (const [key, config] of Object.entries(boosts)) {
    const button = $(key);
    const remaining = game.activeMs(key);
    const wait = game.timers[key];
    const locked = game.total < config.unlock;
    button.disabled = !game.canBoost(key);
    button.classList.toggle('running', remaining > 0);
    button.classList.toggle('locked', locked);
    button.querySelector('.condition').textContent = remaining ? tr('Действует', 'Active') :
      wait ? tr('Перезарядка', 'Cooldown') :
      locked ? tr('От ', 'At ') + compact(config.unlock) + tr(' банов', ' bans') :
      button.disabled ? tr('Нужен автобан', 'Needs auto-bans') : '';
    button.querySelector('.price').textContent = wait ? clock(remaining || wait) : tr('Включить', 'Activate');
  }
  const goal = game.nextProtocol;
  $('protocol-description').textContent = goal
    ? tr('Начни заново и удвой доход навсегда. ', 'Start over to double earnings permanently. ') +
      '×' + game.permanent + ' → ×' + game.permanent * 2
    : tr('Максимальный бонус к доходу ', 'Maximum earnings bonus ') + '×' + game.permanent;
  $('restart').disabled = game.total < goal;
  $('restart').hidden = !goal || !$('restart-check').hidden;
  $('restart').textContent = game.total < goal
    ? tr('От ', 'At ') + compact(goal) + tr(' банов', ' bans')
    : tr('Перезапуск · ×', 'Restart · ×') + game.permanent * 2;
}

for (const key of Object.keys(boosts)) {
  $(key).addEventListener('click', () => {
    advance();
    if (game.startBoost(key)) {
      tone([440, 659, 880]);
      save();
    }
    render();
  });
}

$('restart').addEventListener('click', () => {
  $('restart-check').hidden = false;
  $('restart').hidden = true;
  $('restart-cancel').focus();
});
$('restart-cancel').addEventListener('click', () => {
  $('restart-check').hidden = true;
  $('restart').hidden = false;
  $('restart').focus();
});
$('restart-confirm').addEventListener('click', () => {
  advance();
  if (!game.restart()) return;
  effects.close();
  selectTab(tabs[0]);
  save();
  render();
  notice(tr('Новый протокол KVN · Доход ×', 'New KVN protocol · Earnings ×') + game.permanent);
});

function updateLocation() {
  root.classList.toggle('on-moon',game.lunar);
  $('location').hidden = $('tab-lunar').hidden = !game.lunar;
  document.querySelector('meta[name=theme-color]').content = game.lunar ? '#15183e' : '#afa0ea';
  $('level-help').textContent = game.lunar
    ? tr('Модули во вкладке «Луна» расширяют экипаж. Земные улучшения стоят в 4 раза дороже из-за доставки. Каждая база усиливает общий реестр банов.',
         'Moon modules expand the crew. Shipping makes Earth upgrades cost four times as much. Each base boosts the shared ban list.')
    : tr('Баны опустошают двор, а базы разрушают антенну. Прокачай всё в одном раунде, чтобы получить BANMASTER и открыть Луну.',
         'Bans empty the yard and bases damage the dish. Max out everything in one round to earn BANMASTER and reach the Moon.');
}

function updateSettings() {
  updateLocation();
  const label = soundOn ? tr('Выключить звук', 'Mute') : tr('Включить звук', 'Unmute');
  $('sound').setAttribute('aria-label', label);
  $('sound').title = label;
  $('sound').querySelector('use').setAttribute('href', soundOn ? '#volume' : '#mute');
  $('audio').textContent = soundOn ? tr('Вкл.', 'On') : tr('Выкл.', 'Off');
  $('lang').textContent = tr('Русский', 'English');
  $('save-state').textContent = storageOK
    ? tr('Прогресс сохраняется на этом устройстве. Автобан работает до 4 часов в твоё отсутствие.',
         'Progress is saved on this device. Automatic bans continue for up to 4 hours away.')
    : tr('Сохранение отключено в браузере. Прогресс доступен только до закрытия страницы.',
         'Storage is unavailable. Progress lasts until you close this page.');
}

function render() {
  const next = keys.filter(key => lastTotal < milestone(key) && game.unlocked(key)).at(-1);
  const newlyEarned = game.awards.slice(announced);
  announced = game.awards.length;
  if (newlyEarned.length) {
    const key = newlyEarned.includes('employee') ? 'employee' : newlyEarned.at(-1);
    // Purchase receipts already occupy the shop footer. Keep them visible.
    if (!openDialog()) notice(awardTitle(key), true);
    else if (shop.open && key === 'employee') shopNote(tr('Достижение · ', 'Achievement · ') + awardTitle(key));
    else if (shop.open && key === 'mega') shopNote(tr('Мегаулучшения открыты!', 'Mega upgrades unlocked!'));
    if (key === 'employee') tone([523, 659, 784, 1047, 1318]);
    save();
  } else if (next && (shop.open || !openDialog())) {
    const message = groupOf(next) === 'mega' ? tr('Мегаулучшения открыты!', 'Mega upgrades unlocked!') :
      groupOf(next) === 'bases' ? tr('Доступна база · ', 'Base unlocked · ') + tr(...labels[next]) :
      tr('Открыто улучшение «', 'Unlocked · ') + tr(...labels[next]) + tr('»', '');
    if (shop.open) shopNote(message);
    else notice(message);
  }
  lastTotal = game.total;
  showAmount(score, game.balance);
  showAmount($('run-total'), game.total);
  $('run-label').textContent = roundLabel(game.total);
  $('power').textContent = '+' + compact(game.power + (keyboardShift ? 10 : 0));
  const radioOnly = !game.autoRate && game.radioInterval > 1000;
  $('rate').textContent = radioOnly ? '1' : compact(game.rate);
  $('rate-unit').textContent = radioOnly
    ? tr('за ', 'per ') + game.effect('squads') + tr(' сек.', 's')
    : tr('в сек.', 'per sec');
  rates.classList.toggle('large', game.power >= 1000 || game.rate >= 1000);
  // Position Earth relative to this round's actual counter, not the previous one.
  yard ??= createYard($('yard'), winterTarget, game.lunar);
  const activeModules = game.lunar ? lunarKeys.filter(key => game.levels[key]).length : 0;
  yard.setTotal(game.total, game.baseCount, game.lunar, activeModules);
  $('population').textContent = (game.lunar ? tr('Экипаж базы · ', 'Station crew · ') :
    tr('Жителей во дворе · ', 'Residents in the yard · ')) + yard.population;
  badge.hidden = !keys.some(key => game.canBuy(key));
  meter.hidden = !game.tracksHits;
  if (!meter.hidden) {
    for (const [i, cell] of [...meter.children].entries()) cell.classList.toggle('lit', i < game.hits);
  }
  if (shop.open) updateItems();
  if (settings.open) showAmount($('lifetime'), game.pastBans + game.total);
  if (collection.open) showAwards();
  $('award-badge').hidden = viewed >= announced;
  $('award-badge').textContent = announced - viewed;
  updateBoosts();
}

function pop(parent, el, frames, duration) {
  parent.append(el);
  const anim = el.animate(frames, {duration, easing:'cubic-bezier(.18,.58,.32,1)'});
  anim.onfinish = () => el.remove();
}

function feedback(value, special) {
  if (reduced.matches || !cap.animate) return;
  scoreAnim?.cancel();
  scoreAnim = score.animate([{transform:'scale(1.08)'},{transform:'scale(1)'}], {duration:160,easing:'ease-out'});
  capAnim?.cancel();
  capAnim = cap.animate([{transform:'translateY(5.2%)'},{transform:'translateY(0)'}],
    {duration:195, easing:'cubic-bezier(.18,1.7,.45,1)'});
  if (gains.childElementCount > 55) return;
  const x = 35 + Math.random() * 30;
  const t = document.createElement('span');
  t.className = special ? 'gain hot' : 'gain';
  t.textContent = '+' + compact(value);
  t.style.left = x + '%';
  t.style.top = '22%';
  pop(gains, t, [
    {opacity:0,transform:'translate(-50%, 0) scale(.65)'},
    {opacity:1,transform:'translate(-50%, -32px) scale(1.08)',offset:.2},
    {opacity:1,offset:.6},
    {opacity:0,transform:'translate(-50%, -96px) scale(.94)'}
  ],610);
  for (let i=0; i<5; i++) {
    const spark = document.createElement('i');
    const dir = i % 2 ? -1 : 1;
    spark.style.left = 50 + dir * 24 + '%';
    spark.style.top = 10 + Math.random() * 22 + '%';
    const dx = dir * (20 + Math.random() * 44);
    pop(gains, spark, [{opacity:1,transform:'translate(0,0)'}, {
      opacity:0,transform:'translate(' + dx + 'px,-' + (8 + Math.random()*46) + 'px) scale(.4)'
    }], 280 + Math.random()*140);
  }
}

function hit(useShift) {
  if (openDialog()) return;
  advance();
  const value = game.ban(useShift);
  yard.hit();
  const combo = game.tracksHits && !game.hits;
  dirty = true;
  if (combo && !reduced.matches && meter.animate) {
    meter.animate([{filter:'brightness(3)'},{filter:'brightness(1)'}], {duration:350});
  }
  tone(combo ? [659, 988] : [useShift ? 440 : 330]);
  feedback(value, combo || useShift);
  render();
}

ban.addEventListener('pointerdown', () => capAnim?.cancel());
ban.addEventListener('click', event => hit(event.shiftKey));

function toggleSound() {
  soundOn = !soundOn;
  tone([523, 659]);
  updateSettings();
  save();
}
$('sound').addEventListener('click', toggleSound);
$('audio').addEventListener('click', toggleSound);
$('lang').addEventListener('click', () => {
  root.lang = root.lang === 'ru' ? 'en' : 'ru';
  for (const {el, attr, ru, en} of translations) el[attr] = tr(ru, en);
  try { localStorage.setItem('portfolio.language', root.lang); } catch { /* Session only. */ }
  updateSettings();
  shopNote();
  render();
});

function toggleDialog(pane) {
  if (pane.open) { pane.close(); return; }
  if (openDialog()) return;
  advance();
  $('notice').textContent = '';
  if (pane === settings) {
    $('reset').hidden = false;
    $('confirmation').hidden = true;
    updateSettings();
  } else if (pane === effects) {
    $('restart-check').hidden = true;
  } else if (pane === shop) {
    shelves.scrollTop = 0;
    shopNote();
  }
  pane.showModal();
  pane.scrollTop = 0;
  tone(pane === victory ? [523, 659, 784, 1047, 1318, 1568] : [392, 523]);
  render();
}
$('open-shop').addEventListener('click', () => toggleDialog(shop));
$('options').addEventListener('click', () => toggleDialog(settings));
$('open-achievements').addEventListener('click', () => toggleDialog(collection));
$('open-boosts').addEventListener('click', () => toggleDialog(effects));
for (const pane of dialogs) {
  pane.querySelector('.close').addEventListener('click', () => pane.close());
  pane.addEventListener('click', event => {
    if (event.target !== pane) return;
    const box = pane.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) pane.close();
  });
}
$('reset').addEventListener('click', () => {
  $('reset').hidden = true;
  $('confirmation').hidden = false;
  $('cancel').focus();
});
$('cancel').addEventListener('click', () => {
  $('confirmation').hidden = true;
  $('reset').hidden = false;
  $('reset').focus();
});
$('confirm').addEventListener('click', () => {
  game = new Game();
  announced = viewed = 0;
  updateLocation();
  selectTab(tabs[0]);
  lastTick = Date.now();
  settings.close();
  save();
  render();
  notice(tr('Прогресс сброшен', 'Progress reset'));
});

document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing || event.repeat) return;
  if (event.key === 'Shift') { keyboardShift = true; render(); return; }
  if (event.code === 'KeyX' && openDialog()) {
    openDialog().close();
    return;
  }
  if (event.code === 'KeyE') { toggleDialog(shop); return; }
  if (openDialog()) return;
  if (event.code === 'KeyR') {
    event.preventDefault();
    hit(event.shiftKey);
  }
});
document.addEventListener('keyup', event => {
  if (event.key === 'Shift') { keyboardShift = event.shiftKey; render(); }
});
window.addEventListener('blur', () => {
  keyboardShift = false;
  render();
});

function refresh() {
  const timed = game.timers.dns || game.timers.runet || (shop.open && game.radioInterval);
  if (advance() || timed) render();
  if (dirty && Date.now() - lastSave >= 1000) save();
}
function pause() {
  advance();
  save();
}
document.addEventListener('visibilitychange', () => document.hidden ? pause() : refresh());
window.addEventListener('pagehide', pause);
window.addEventListener('pageshow', refresh);
setInterval(() => { if (!document.hidden) refresh(); }, 200);

document.querySelector('meta[name=color-scheme]').content = 'only light';
const idle = advance();
save();
updateSettings();
if (game.lunar && !lunarKeys.some(key => game.levels[key])) selectTab($('tab-lunar'));
if (idle) notice(tr('Пока тебя не было ', 'While away ') + '+' + compact(idle));
render();
