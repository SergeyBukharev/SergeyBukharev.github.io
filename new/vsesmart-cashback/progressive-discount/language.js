// Use the same language as the portfolio, including the interactive labels.
const english = document.documentElement.lang === 'en';
const translations = {
  '← Гипотезы': '← Hypotheses',
  'Всёсмарт / Программа лояльности': 'Vsesmart / Loyalty programme',
  Прогрессивная: 'Progressive',
  скидка: 'discount',
  'Ещё 800 ₽ в корзине — и скидка на весь заказ вырастет с 5 до 10%. Как показать эту выгоду ещё на главной?':
    'Add ₽800 to the cart and the discount on the whole order goes from 5% to 10%. How can we show that on the home screen?',
  'к конверсии в добавление товаров и услуг в корзину':
    'in the conversion rate for adding products and services to the cart',
  Экономия: 'Savings',
  'Ваша скидка': 'Your discount',
  'В корзине': 'In the cart',
  Исследование: 'Research',
  интервью: 'interviews',
  'Сколько ещё': 'How much more',
  'до скидки?': 'to save?',
  'Участникам программы приходилось возвращаться в корзину, чтобы проверить сумму до следующего порога.':
    'Members had to return to the cart to see how much more they needed to spend for the next discount.',
  Гипотеза: 'Hypothesis',
  '— если показать сумму на главной, покупатели чаще дополнят заказ.':
    '— showing the amount on the home screen will encourage more shoppers to add items.',
  'Фрагмент интервью': 'Interview excerpt',
  'Тестирование · RITE': 'Testing · RITE',
  'Модель · 9 участников': 'Model · 9 participants',
  'Три итерации': 'Three iterations',
  Индикатор: 'Indicator',
  Подсказка: 'Hint',
  Расчёт: 'Total',
  Главная: 'Home',
  'На все товары': 'On all items',
  'Как найти скидку?': 'Where is my discount?',
  'Проблема · участники 1–2': 'Problem · participants 1–2',
  'Оба участника искали скидку в корзине.': 'Both looked for their discount in the cart.',
  Изменение: 'Change',
  'Вынесли кольцо с процентом на главную.': 'We put a ring showing the percentage on the home screen.',
  'Проверка · участники 3–4': 'Test · participants 3–4',
  'Оба нашли свои 5% на главной.': 'Both found their 5% on the home screen.',
  Ещё: 'Add',
  'до скидки 10%': 'for 10% off',
  'Сколько добавить?': 'How much should I add?',
  'Проблема · участники 3–4': 'Problem · participants 3–4',
  'Один участник насчитал 1 010 ₽ вместо 800 ₽.': 'One participant calculated ₽1,010 instead of ₽800.',
  'Показали остаток до порога в рублях.': 'We showed the remaining amount in rubles.',
  'Проверка · участники 5–6': 'Test · participants 5–6',
  'Оба сразу назвали 800 ₽.': 'Both immediately said ₽800.',
  'К оплате': 'To pay',
  Товары: 'Items',
  'Скидка на всё': 'Order discount',
  Итого: 'Total',
  'На что действует скидка?': 'Which items qualify?',
  'Проблема · участники 5–6': 'Problem · participants 5–6',
  'Один участник ждал скидку только на новый товар.':
    'One participant expected a discount on the new item only.',
  'Показали экономию на всём заказе.': 'We showed the savings on the whole order.',
  'Проверка · участники 7–9': 'Test · participants 7–9',
  'Все трое верно назвали итог — 4 500 ₽.': 'All three got the total right at ₽4,500.',
  Решение: 'Solution',
  'Главная и корзина': 'Home and cart',
  'Одна скидка на весь заказ': 'One discount for the whole order',
  'На главной': 'Home screen',
  'Нажмите на кольцо, чтобы увидеть условия.': 'Tap the ring to see the terms.',
  'Рядом с итогом — сумма до цели.': 'The remaining amount appears next to the total.',
  Прототип: 'Prototype',
  'Условные пороги': 'Sample thresholds',
  'Как растёт': 'A growing',
  'При сумме 4 200 ₽ товар за 800 ₽ поднимет скидку с 5% до 10%. К оплате прибавится 510 ₽.':
    'Adding an ₽800 item to a ₽4,200 cart takes the discount from 5% to 10%. The total goes up by just ₽510.',
  'от 3 000 ₽': 'from ₽3,000',
  'от 5 000 ₽': 'from ₽5,000',
  'от 8 000 ₽': 'from ₽8,000',
  Сброс: 'Reset',
  Скидка: 'Discount',
  'Повторить анимацию': 'Replay',
  'Показать 15%': 'Show 15%',
  Брендирование: 'Branding',
  Всёсмарт: 'Vsesmart',
  'Скидка в цветах': 'Colours of',
  'На главной синий показывает прогресс. В корзине тот же цвет выделяет уже пройденную часть шкалы. На обороте круга он становится фоном для суммы экономии.':
    'Blue shows progress on the home screen and highlights the completed steps in the cart. On the back of the ring it frames the amount saved.',
  'Цвет кольца, шкалы и кнопки задаёт один токен. Его можно изменить сразу для всех трёх элементов.':
    'A single token sets the colour of the ring, the bar and the button. Changing it updates all three.',
  Акцент: 'Accent',
  Карточка: 'Surface',
  Подложка: 'Panel',
  Текст: 'Text',
  Фон: 'Canvas',
  'Как связаны значения': 'How values connect',
  'Цвет и размеры шкалы взяты из макета корзины. Имена токенов, анимация и пороги предложены для прототипа.':
    'The colours and bar dimensions come from the cart design. The prototype introduces token names, animations and discount thresholds.',
  'К анимации ↑': 'Back to animation ↑',
  Токены: 'Tokens',
  Цвет: 'Colour',
  Типографика: 'Typography',
  Отступы: 'Spacing',
  Скругления: 'Radii',
  Размеры: 'Sizes',
  Эффекты: 'Effects',
  Движение: 'Motion',
  Связи: 'Aliases',
  'Скопировать JSON': 'Copy JSON',
  'Лояльность · NPS': 'Loyalty · NPS',
  'Модельные данные': 'Modelled data',
  'Готовность рекомендовать': 'Would shoppers recommend us?',
  'Два опроса по 200 покупателей. NPS — доля промоутеров минус доля критиков.':
    'Two surveys of 200 shoppers each. NPS is the share of promoters minus the share of detractors.',
  'пунктов NPS': 'NPS points',
  'Распределение ответов': 'Survey responses',
  До: 'Before',
  После: 'After',
  'Расчёт NPS по двум вымышленным опросам. Количество ответов и доля каждой группы.':
    'NPS for two simulated surveys. Response counts and percentages by group.',
  Группа: 'Group',
  Разница: 'Change',
  Промоутеры: 'Promoters',
  '9–10 баллов': '9–10 points',
  '+9 п. п.': '+9 pp',
  Нейтральные: 'Passives',
  '7–8 баллов': '7–8 points',
  '−4 п. п.': '−4 pp',
  Критики: 'Detractors',
  '0–6 баллов': '0–6 points',
  '−5 п. п.': '−5 pp',
  'Всего ответов': 'Responses',
  'В пунктах': 'Points',
  'Результаты · AAARR': 'Results · AAARR',
  'Воронка покупок': 'Purchase funnel',
  'Доли от 10 000 покупателей, открывших корзину. Выберите этап для сравнения.':
    'Share of 10,000 shoppers who opened the cart. Choose a step to compare.',
  'Увидели скидку': 'Saw discount',
  'Открыли условия': 'Read terms',
  'Дополнили корзину': 'Added items',
  'Оплатили заказ': 'Paid',
  'Купили снова': 'Bought again',
  'В корзине видно, сколько добавить до следующей скидки.':
    'The cart shows how much more to spend for the next discount.',
  '+460 чел.': '+460 people',
  'Все корзины': 'All carts',
  'Модельные данные, включая корзины без новых товаров':
    'Modelled data, including carts with no new items',
  'Средний чек': 'Average order',
  'Конверсия в оплату': 'Payment conversion',
  'Выручка на человека': 'Revenue per user',
  'Маржа на человека': 'Margin per user',
  'Как считали': 'How we calculated it',
  'Сравниваем фиксированную скидку по карте и прогрессивную скидку на весь заказ. Каждый следующий этап включает только тех, кто прошёл предыдущий. Срок для повторной покупки — 30 дней после оплаты.':
    'We compare a fixed loyalty card discount with a progressive discount on the entire order. Each step includes only those who completed the previous one. Repeat purchases count within 30 days of payment.',
  'Из 10 000 человек корзину дополнили 2 500 до запуска и 2 960 после. Разница — 4,6 п. п., или 18,4% относительно исходной доли.':
    'Of 10,000 shoppers, 2,500 added items before launch and 2,960 after. That is an increase of 4.6 percentage points, or 18.4% relative to the original share.',
  'Для экономики берём первую корзину каждого участника, включая неоплаченные. Выручка на человека равна среднему чеку после скидки, умноженному на конверсию в оплату.':
    'We count the first cart of each shopper, including unpaid carts. Revenue per user equals average order value after the discount multiplied by the share who paid.',
  'Доля новых посетителей, вступивших в программу': 'Share of new visitors who joined the programme',
  'Доля покупателей, пригласивших друга · Referral': 'Share of shoppers who referred a friend',
  'Доля возвратов': 'Return rate',
  'Вывод по модели': 'Model findings',
  'Выручка выросла.': 'Revenue rose.',
  Маржа: 'Margin',
  'снизилась.': 'fell.',
  'На человека — плюс 101 ₽ выручки и минус 2 ₽ маржи. Следующий шаг — проверить другие пороги скидки.':
    'Per shopper, revenue rose by ₽101 and margin fell by ₽2. The next step is to test other discount thresholds.',
  'Источники и методика': 'Sources and methods',
  'Из исходного кейса взяты 7 интервью, экраны и рост конверсии на 18,4%. Воронка, экономика, RITE и NPS рассчитаны на условных данных.':
    'The seven interviews, screens and 18.4% conversion lift come from the original case study. Funnel, unit economics, RITE and NPS figures are illustrative.',
  'План проверки — сравнить прежние условия, скидку только в корзине и ту же скидку с индикатором на главной. Главная метрика — маржа на участника.':
    'The plan is to compare the original terms, the discount shown in the cart alone, and the same discount with an indicator on the home screen. The primary metric is margin per member.',
  'Майкл Медлок и соавторы — метод RITE': 'Michael Medlock et al. — RITE method',
  'Bain & Company — расчёт NPS': 'Bain & Company — NPS calculation',
  'Amplitude — классическая модель AARRR': 'Amplitude — the AARRR framework',
  '. В кейсе добавлен этап знакомства с программой, а рекомендации вынесены отдельно.':
    '. This model adds awareness of the programme and tracks referrals separately.',
  'Fireworks от JcToon в Rive': 'Fireworks by JcToon in Rive',
  '— ориентир для анимации частиц. Эффект в прототипе написан на WebGL с резервной отрисовкой в Canvas 2D.':
    'inspired the particle animation. The prototype uses WebGL with a Canvas 2D fallback.',
  '(референс по': '(reference via',
  '· мягкое свечение и затухание': '· soft glow and fade',
  'Прогрессивная скидка': 'Progressive discount',
  'Наверх ↑': 'Back to top ↑',
  'Навигация по кейсу': 'Case navigation',
  'Интерактивный пример прогрессивной скидки': 'Interactive progressive discount demo',
  'Сбросить сумму и скидку до 0%': 'Reset cart and discount to zero',
  'Сбросить до 0%': 'Reset to 0%',
  'Вариант анимации': 'Animation style',
  'V1 — пружина': 'V1 — spring',
  'V2 — оборот и экономия': 'V2 — flip and savings',
  Закрыть: 'Close',
  'Стоимость корзины': 'Cart value',
  'Фрагмент таблицы пользовательских интервью': 'Excerpt from shopper interviews',
  'Итерации исследования RITE': 'RITE study iterations',
  'Исходный экран главной магазина с плавающим индикатором скидки':
    'Original shop home screen with the floating discount indicator',
  'Попробовать расчёт': 'Try the calculator',
  'Исходный экран корзины с блоком прогрессивной скидки': 'Original cart with the progressive discount',
  'Палитра из макета Всёсмарт': 'Vsesmart colour palette',
  'Перейти к расчёту скидки': 'Go to the discount calculator',
  'Группа токенов': 'Token group',
  'Значения выбранной группы': 'Values for the selected group',
  'JSON с токенами': 'Tokens as JSON',
  'До или после внедрения скидки': 'Before or after the launch',
  'Этапы покупки. Выберите этап, чтобы увидеть изменение интерфейса.':
    'Purchase steps. Select one to see the interface change.',
  'Кольцо на главной показывает скидку на весь заказ.':
    'The ring on the home screen shows the discount on the whole order.',
  'О скидке по карте покупатель узнавал только в корзине.':
    'Shoppers only saw their card discount in the cart.',
  'Нажатие на кольцо открывает шторку с тремя уровнями скидки.':
    'The ring opens a sheet with all three tiers.',
  'За условиями нужно было идти в раздел программы лояльности.':
    'Shoppers had to open the loyalty programme section to read the terms.',
  'Скидка по карте была фиксированной. Сумма заказа на неё не влияла.':
    'The fixed card discount stayed the same regardless of order value.',
  'Рядом с кнопкой оплаты видны итог и экономия в рублях.':
    'The total and the savings appear next to the payment button.',
  'В корзине показывали итог после скидки, без суммы экономии.':
    'The cart showed the discounted total without the savings.',
  'При новой покупке действуют те же три уровня скидки.':
    'The same three tiers apply to the next order.',
  'При повторной покупке действовала та же скидка по карте.':
    'The same fixed card discount applied to the next order.',
  'Открыть скидки': 'View discounts',
  'Открыть подробности скидки': 'See discount details',
  'Добавить товары на 800 рублей': 'Add ₽800 in items',
  'Скидка применена': 'Discount applied',
  Максимум: 'Top tier',
  ' до ': ' for ',
  'Экономия ': 'You save ',
  'На всю корзину': 'On all items',
  'В корзине ': 'In the cart ',
  'Начать заново с 0%': 'Reset to 0%',
  'Добавить товары на ': 'Add items worth ',
  ' внедрения. ': ' launch. ',
  ' из 10 000. ': ' out of 10,000. ',
  ' чел.': ' people',
  ' мс': ' ms',
  ' px/мс': ' px/ms',
  Скопировано: 'Copied',
  'Выделить JSON': 'Select JSON',
  'Токены скопированы': 'Tokens copied',
  'Выделенный текст можно скопировать вручную': 'Copy the selected text manually',
};
function translate(text) {
  return english ? (translations[text] ?? text) : text;
}
if (english) {
  document.title = 'Vsesmart · Progressive discount · Sergey Bukharev';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style')) continue;
    const text = node.data.trim();
    if (text) node.data = node.data.replace(text, translate(text).replace(/(\d),(\d)/g, '$1.$2'));
  }
  for (const attr of ['aria-label', 'alt', 'title', 'data-title', 'data-note', 'data-prior']) {
    for (const el of document.querySelectorAll('[' + attr + ']')) {
      el.setAttribute(attr, translate(el.getAttribute(attr)));
    }
  }
}
