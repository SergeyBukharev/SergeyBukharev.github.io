(() => {
  'use strict';

  const buttons = [...document.querySelectorAll('.avatar')];
  if (!buttons.length || document.documentElement.classList.contains('embedded')) return;
  const favicon = document.querySelector('link[rel="icon"][data-avatar-favicon]');
  const firstFavicon = favicon?.getAttribute('href');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const path = '/new/media/avatars/';
  const version = '?v=91224d78';
  // Rows follow “avatars set” in Figma. The last two are the same pose for dark and light.
  const avatars = [
    ['ru', 'Привет!', '👋', 'Сергей Бухарев в голубой футболке с рюкзаком', 'Sergey Bukharev in a blue T-shirt with a backpack'], // 01
    ['en', 'oiia.', '', 'Портрет Сергея с эффектом старого монитора', 'Sergey with a retro CRT effect'], // 02
    ['it', 'Ciao!', '☀', 'Сергей с чёрным рюкзаком, вид со спины', 'Sergey with a black backpack, seen from behind'], // 03
    ['fi', 'Moi!', '⌖', 'Фигура с направляющими для анимации', 'A figure with animation controls'], // 04
    ['de', 'Hallo!', '☕', 'Мультяшный Сергей в серо-голубой футболке', 'A cartoon Sergey in a blue-grey T-shirt'], // 05
    ['fr', 'Salut !', '✎', 'Скетч Сергея синей ручкой', 'A blue ink sketch of Sergey'], // 06
    ['es', '¡Hola!', '☼', 'Жёлтый персонаж с рюкзаком', 'A yellow cartoon character with a backpack'], // 07
    ['sv', 'Hej!', '◆', 'Сергей в светлой футболке, рисунок тушью', 'An ink drawing of Sergey in a pale T-shirt'], // 08
    ['cs', 'Ahoj!', '⚙', 'Сергей в серебристой броне', 'Sergey in silver armour'], // 09
    ['nl', 'Hoi!', '⚡', 'Супергерой в красном костюме', 'A superhero in a red suit'], // 10
    ['ga', 'Dia duit!', '☘', 'Рыцарь в белой тунике и чёрном плаще', 'A knight in a white tunic and black cape'], // 11
    ['pt', 'Olá!', '🐝', 'Пчеловод с сотами и корзиной', 'A beekeeper carrying honeycomb and a basket'], // 12
    ['lt', 'Labas!', '✧', 'Сергей, нарисованный цветными карандашами', 'Sergey drawn in coloured pencil'], // 13
    ['en', 'Howdy!', '🤠', 'Ковбой в шляпе с лассо на поясе', 'A cowboy in a hat with a lasso on his belt'], // 14
    ['sw', 'Jambo!', '☺', 'Рисованный персонаж в светлой футболке и кедах', 'A cartoon character in a pale T-shirt and sneakers'], // 15
    ['hu', 'Szia!', '⚔', 'Воин в узорчатых доспехах', 'A warrior in ornate armour'], // 16
    ['pl', 'Cześć!', '◎', 'Сергей в чёрной куртке и белой футболке', 'Sergey in a black jacket and white T-shirt'], // 17
    ['is', 'Hæ!', '❄', 'Седой путник в меховой одежде', 'A grey-haired traveller wearing furs'], // 18
    ['fi', 'Terve!', '🤘', 'Рокер в кожаной куртке с белым гримом', 'A rocker in a leather jacket with white face paint'], // 19
    ['et', 'Tere!', '⬛', 'Персонаж из кубиков с рюкзаком', 'A blocky figure with a backpack'], // 20
    ['ro', 'Bună!', '♠', 'Сергей в рыжей куртке с рюкзаком', 'Sergey in a brown jacket with a backpack'], // 21
    ['lv', 'Sveiki!', '📦', 'Курьер с оранжевой коробкой', 'A courier holding an orange box'], // 22
    ['tr', 'Merhaba!', '☽', 'Персонаж в куртке с жёлтыми проводами', 'A figure in a jacket with yellow cables'], // 23
    ['bg', 'Здравей!', '🛹', 'Сергей в чёрной футболке со скейтбордом', 'Sergey in a black T-shirt holding a skateboard'], // 24
    ['uk', 'Привіт!', '⚑', 'Панк с зелёным ирокезом', 'A punk with a green mohawk'], // 25
    ['gd', 'Halò!', '♫', 'Музыкант в килте с волынкой', 'A musician in a kilt holding bagpipes'], // 26
    ['sr', 'Здраво!', '🎸', 'Сергей с бас-гитарой', 'Sergey holding a bass guitar'], // 27
    ['hr', 'Bok!', '↟', 'Путешественник с длинной бородой', 'A traveller with a long beard'], // 28
    ['cy', 'Shwmae!', '♧', 'Сергей в переливающемся костюме', 'Sergey in an iridescent outfit'], // 29
    ['id', 'Halo!', '≈', 'Персонаж с бирюзовым галстуком и цифровыми помехами', 'A character with a turquoise tie and glitch effects'], // 30
    ['eu', 'Kaixo!', '★', 'Сергей в голубой футболке с тёмным рюкзаком', 'Sergey wearing a blue T-shirt and a dark backpack'], // 31
    ['mt', 'Bonġu!', '✵', 'Фантастическое существо с яркими щупальцами', 'A fantasy creature with bright tentacles'], // 32
    ['sk', 'Čau!', '✶', 'Существо с красными отростками и человеческим лицом', 'A creature with red tendrils and a human face'], // 33
    ['ca', 'Hola!', '∞', 'Человек с полупрозрачными розовыми лентами', 'A man wrapped in translucent pink ribbons'], // 34
    ['sl', 'Živjo!', '❖', 'Фигура с розовыми волокнами на плече и руке', 'A figure with pink fibres on one shoulder and arm'], // 35
    ['el', 'Γεια!', '🏛', 'Атлет с красными прожилками на плече', 'An athlete with red streaks on his shoulder'], // 36
    ['la', 'Salve!', '✴', 'Мускулистый атлет в коричневой повязке', 'A muscular athlete wearing a brown loincloth'], // 37
    ['ja', 'やあ！', '⚙', 'Механические детали на плече и лице Сергея', 'Mechanical parts on Sergey’s shoulder and face'], // 38
    ['ko', '안녕!', '✹', 'Лицо и плечи персонажа покрыты металлическими деталями', 'Metal parts cover the character’s face and shoulders'], // 39
    ['eo', 'Saluton!', '▲', 'Геометрическая иллюстрация человека с рюкзаком', 'A geometric illustration of a man with a backpack'], // 40
    ['da', 'Hejsa!', '○', 'Сергей в белой водолазке и джинсах', 'Sergey in a white turtleneck and jeans'], // 41
    ['zh', '你好！', '🗞', 'Сергей в светлой куртке с газетой', 'Sergey in a light jacket holding a newspaper'], // 42
    ['de', 'Moin!', '◈', 'Сергей в тёмной куртке с красными полосами', 'Sergey in a dark jacket with red stripes'], // 43
    ['en', 'Hello!', '🤖', 'Киборг в тяжёлой металлической броне', 'A cyborg in heavy metal armour'], // 44
    ['da', 'Hej!', '🧱', 'Игрушечная фигурка Сергея из конструктора', 'A toy brick figure of Sergey'], // 45
    ['no', 'Hei!', '🏹', 'Лучник в белой зимней одежде', 'An archer in white winter gear'], // 46
    ['pt', 'Oi!', '📱', 'Сергей в оранжевой футболке с телефоном', 'Sergey in an orange T-shirt holding a phone'], // 47
    ['ga', 'Haigh!', '🌿', 'Сергей в голубой футболке на зелёном фоне', 'Sergey in a blue T-shirt against a green backdrop'], // 48
    ['it', 'Salve!', '💼', 'Сергей в деловом костюме с галстуком', 'Sergey in a business suit and tie'], // 49
    ['en', 'Hi!', '🥾', 'Сергей в спортивной куртке и высоких сапогах', 'Sergey in a tracksuit jacket and tall boots'], // 50
    ['fr', 'Coucou !', '🍃', 'Рисованный Сергей в зелёной рубашке', 'A drawing of Sergey wearing a green shirt'], // 51
    ['es', '¡Buenas!', '✌', 'Рисованный Сергей в футболке с принтом', 'An illustration of Sergey in a printed T-shirt'], // 52
    ['en', 'Hey!', '💥', 'Сергей на фоне ярких комиксных вспышек', 'Sergey against a colourful comic book burst'], // 53
    ['haw', 'Aloha!', '🕶', 'Сергей в солнцезащитных очках и белой футболке', 'Sergey in sunglasses and a white T-shirt'], // 54
    ['fr', 'Bonjour !', '◐', 'Сергей наполовину в карандашной штриховке', 'Sergey half transformed into a pencil sketch'], // 55
    ['de', 'Servus!', '⛓', 'Сергей в кожаной куртке с шипами', 'Sergey in a studded leather jacket'], // 56
    ['ja', 'にゃあ！', '=^.^=', 'Сергей с кошачьими ушами и усами', 'Sergey with cat ears and whiskers'], // 57
    ['mi', 'Kia ora!', '☂', 'Сергей в прозрачном дождевике', 'Sergey in a transparent raincoat'], // 58
    ['nl', 'Dag!', '🧦', 'Сергей в майке, шортах и тапочках', 'Sergey in a tank top, shorts and slippers'], // 59
    ['sv', 'Hallå!', '🏍', 'Сергей в чёрной кожаной куртке', 'Sergey in a black leather jacket'], // 60
    ['et', 'Hei!', '✒', 'Сергей в стиле рисованного комикса', 'Sergey as a comic strip character'], // 61
    ['it', 'Buondì!', '◓', 'Сергей в тёмных очках и куртке', 'Sergey in dark glasses and a jacket'], // 62
    ['ru', 'Салют!', '🎨', 'Сергей с таблицей для настройки цвета', 'Sergey holding a colour chart'], // 63
    ['en', 'Action!', '🎬', 'Сергей с кинохлопушкой', 'Sergey with a film clapperboard'], // 64
    ['ru', 'Поехали!', '🚀', 'Космонавт с рацией', 'An astronaut holding a radio'], // 65
    ['pl', 'Hej!', '⚒', 'Сергей в рабочем комбинезоне с инструментами', 'Sergey in overalls with a tool belt'], // 66
    ['fi', 'Hei!', '📐', 'Чертёж фигуры Сергея в голубых тонах', 'A blueprint of Sergey in blue tones'], // 67
    ['fr', 'Salut !', '🐞', 'Персонаж в костюме божьей коровки', 'A character in a ladybird costume'], // 68
    ['ko', '안녕하세요!', '🖤', 'Сергей с чёрными волосами и розовым сердцем на футболке', 'Sergey with black hair and a pink heart on his T-shirt'], // 69
    ['ru', 'Здорово!', '↓', 'Сергей с табличкой «Дизайн» в виде стрелки', 'Sergey holding an arrow-shaped design sign'], // 70
    ['en', 'Hi there!', '🖌', 'Сергей с табличкой Art в виде облака', 'Sergey holding a cloud-shaped Art sign'], // 71
    ['es', '¡Qué tal!', '⬟', 'Сергей в чёрном костюме и водолазке', 'Sergey in a black suit and turtleneck'], // 72
    ['de', 'Grüß dich!', '☁', 'Сергей в бежевом плаще и тёмных очках', 'Sergey in a beige trench coat and sunglasses'], // 73
    ['la', 'Ave!', '🪄', 'Юный волшебник в мантии с палочкой', 'A young wizard in a robe holding a wand'], // 74
    ['en', 'Yo!', '🎮', 'Рисованный герой в очках и бирюзовой куртке', 'A cartoon hero in glasses and a teal jacket'], // 75
    ['en', 'Ho ho ho!', '🎅', 'Сергей в костюме Санта-Клауса', 'Sergey dressed as Santa Claus'], // 76
    ['ru', 'С праздником!', '❄', 'Дед Мороз в синей шубе с посохом', 'A winter wizard in a blue coat holding a staff'], // 77
    ['pt', 'Olá!', '✂', 'Стикер Сергея в майке с белой обводкой', 'A white-outlined sticker of Sergey in a tank top'], // 78
    ['sk', 'Ahoj!', '⚡', 'Персонаж в зелёной футболке с механической рукой', 'A character in a green T-shirt with a mechanical arm'], // 79
    ['en', 'Cheers!', '🔍', 'Сыщик в клетчатой кепке с трубкой', 'A detective in a checked cap with a pipe'], // 80
    ['haw', 'Aloha!', '🫧', 'Сергей с игрушечным пистолетом для мыльных пузырей', 'Sergey holding a bubble gun'], // 81
    ['fr', 'Bonsoir !', '🫧', 'Иллюстрация джентльмена в костюме среди пузырей', 'An illustrated gentleman in a suit surrounded by bubbles'], // 82
    ['it', 'Ehilà!', '♣', 'Сергей в рубашке с подтяжками', 'Sergey wearing a shirt and braces'], // 83
    ['sv', 'Tjena!', '🎧', 'Сергей в синем свитере с наушниками', 'Sergey in a blue sweater with headphones'], // 84
    ['nl', 'Hallo!', '⬢', 'Плоская иллюстрация Сергея в футболке', 'A flat illustration of Sergey in a T-shirt'], // 85
    ['en', 'Roger!', '✈', 'Сергей в лётном комбинезоне', 'Sergey in a flight suit'], // 86
    ['es', '¡Miau!', '🐾', 'Персонаж в чёрном костюме с кошачьей маской', 'A figure in a black suit with a cat mask'], // 87
    ['en', 'Hey!', '☠', 'Сергей в футболке с черепом', 'Sergey wearing a skull T-shirt'], // 88
    ['la', 'Salve!', '🦴', 'Скелет человека в полный рост', 'A full-length human skeleton'], // 89
    ['pl', 'Witaj!', '♦', 'Сергей в бордовой рубашке с курткой', 'Sergey in a burgundy shirt and jacket'], // 90
    ['ru', 'Потянешь?', '❓', 'Мим в берете с табличкой «Потянешь?»', 'A mime wearing a beret and holding a sign'], // 91
    ['eu', 'Aupa!', '△', 'Полигональный персонаж в розовой футболке', 'A low-poly figure in a pink T-shirt'], // 92
    ['de', 'Glück auf!', '⛑', 'Рабочий в синей форме и каске', 'A worker in blue overalls and a hard hat'], // 93
    ['fr', 'Bon appétit !', '🍴', 'Повар в белом колпаке', 'A chef in a white toque'], // 94
    ['no', 'Hallo!', '⛷', 'Лыжник в красной куртке и маске', 'A skier in a red jacket and goggles'], // 95
    ['el', 'Χαίρε!', '🔮', 'Персонаж в тоге со светящейся сферой', 'A figure in a toga holding a glowing orb'], // 96
    ['en', 'Groovy!', '📻', 'Сергей с магнитофоном в стиле семидесятых', 'Sergey holding a vintage boombox'], // 97
    ['ru', 'С лёгким паром!', '♨', 'Сергей в банном халате с веником', 'Sergey in a bathrobe holding a birch whisk'], // 98
    ['es', '¡Hola!', '🪵', 'Деревянный манекен для рисования', 'A wooden artist’s mannequin'], // 99
    ['en', 'Greetings!', '✨', 'Маг с посохом и картами', 'A mage with a staff and cards'], // 100
    ['en', 'Hey there!', '🕸', 'Сергей в красно-синем костюме с эмблемой паука', 'Sergey in a red and blue suit with a spider emblem'], // 101
    ['it', 'Salve!', '🩺', 'Врач в белом халате с рюкзаком', 'A doctor in a white coat with a backpack'], // 102
    ['ru', 'Привет!', '🍞', 'Сергей с картонной табличкой о дизайне', 'Sergey holding a cardboard sign about design'], // 103
    ['fr', 'Bienvenue !', '⚓', 'Сергей в длинном синем камзоле', 'Sergey in a long blue frock coat'], // 104
    ['de', 'Hallo!', '🧙', 'Волшебник в остроконечной шляпе', 'A wizard in a pointed hat'], // 105
    ['pt', 'Tudo bem?', '🏃', 'Сергей в красном спортивном костюме', 'Sergey in a red tracksuit'], // 106
    ['en', 'Hello!', '🧪', 'Учёный с фантастическим прибором', 'A scientist holding a sci-fi device'], // 107
    ['uk', 'Вітаю!', '🌻', 'Сергей в жёлтой футболке', 'Sergey in a yellow T-shirt'], // 108
    ['en', 'Hi!', '🕶', 'Сергей в тёмных очках и кожаных брюках', 'Sergey wearing sunglasses and leather trousers'], // 109
    ['de', 'Guten Tag!', '🎩', 'Пожилой мужчина в чёрном костюме', 'An older man in a black suit'], // 110
    ['sv', 'Hejsan!', '🧶', 'Вязаная игрушка в голубой футболке', 'A knitted doll in a blue T-shirt'], // 111
    ['en', 'Unbox me!', '📦', 'Фигурка Сергея в коробке с прозрачным окном', 'An action figure of Sergey in a window box'], // 112
    ['ja', 'どうも！', '🎵', 'Сергей в наушниках и зелёной куртке', 'Sergey in headphones and a green jacket'], // 113
    ['fr', 'Bonjour !', '🔑', 'Брелок в виде фигурки Сергея', 'A key ring shaped like Sergey'], // 114
    ['fi', 'Moi!', '🎒', 'Сергей с чёрной сумкой через плечо', 'Sergey with a black shoulder bag'], // 115
    ['la', 'Ave!', '🏺', 'Бронзовая статуя Сергея', 'A bronze statue of Sergey'], // 116
    ['en', 'Online!', '🔋', 'Сергей в механическом экзоскелете', 'Sergey wearing a mechanical exoskeleton'], // 117
    ['en', 'Peace!', '☮', 'Сергей с антивоенным плакатом', 'Sergey holding an anti-war sign'], // 118
    ['ru', 'С Новым годом!', '🎄', 'Ёлочная игрушка в новогоднем свитере', 'A Christmas ornament in a festive sweater'], // 119
    ['hr', 'Bok!', '🍀', 'Сергей в зелёной рубашке и бежевых брюках', 'Sergey wearing a green shirt and beige trousers'], // 120
    ['it', 'Ciao!', '🌱', 'Сергей в зелёном медицинском костюме с принтом', 'Sergey wearing patterned green scrubs'], // 121
    ['fr', 'Coucou !', '🌙', 'Сергей в светлой пижаме с рисунком', 'Sergey in light printed pyjamas'], // 122
    ['en', 'Riddle me!', '？', 'Человек в зелёном костюме со знаками вопроса', 'A man in a green suit covered in question marks'], // 123
    ['en', 'Smile!', '🃏', 'Персонаж в бордовом костюме с клоунским гримом', 'A figure in a burgundy suit with clown makeup'], // 124
    ['haw', 'Aloha!', '🌺', 'Сергей в яркой рубашке и полосатых брюках', 'Sergey in a floral shirt and striped trousers'], // 125
    ['es', '¡Hola!', '🎪', 'Клоун в разноцветном костюме', 'A clown in a colourful suit'], // 126
    ['fr', 'Bonjour !', '⚜', 'Иллюстрация офицера в треуголке', 'An illustration of an officer in a tricorne'], // 127
    ['ru', 'Добрый день!', '📖', 'Сергей с книгой и галстуком с рисунком', 'Sergey holding a book and wearing a patterned tie'], // 128
    ['en', 'Hi!', '♟', 'Сергей в чёрном жилете без рукавов', 'Sergey in a sleeveless black vest'], // 129
    ['pl', 'Cześć!', '🧹', 'Сергей в клетчатой рубашке с метлой', 'Sergey in a checked shirt holding a broom'], // 130
    ['en', 'Hi!', '✏', 'Сергей со стилусом и панелью инструментов', 'Sergey with a stylus and a toolbar'], // 131
    ['da', 'Hejsa!', '○', 'Белый человечек из линий', 'A white stick figure'], // 132
    ['no', 'Hei!', '●', 'Чёрный человечек из линий', 'A black stick figure'] // 133
  ];

  const conserveData = () => navigator.connection?.saveData || /[23]g/.test(navigator.connection?.effectiveType)
    || navigator.connection?.downlink < 2;
  const sounds = [1, 2, 3].map(n => {
    const audio = new Audio();
    audio.preload = 'none';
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
    element.animate(frames, { duration: element === bubble ? 440 : 280 });
  }

  const greenPortrait = 47; // 48.webp is the only full-bleed photograph.
  const count = avatars.length - 1;
  const wrap = index => (index + count) % count;
  // Change the browsing order without renumbering the atlas, favicons or greetings.
  const santa = 75; // 76.webp
  const home = document.body.classList.contains('home');
  function frame(index) {
    if (index === 1) return santa;
    if (index > 1 && index <= santa) return index - 1;
    return index === count - 1 && document.documentElement.dataset.theme === 'light' ? count : index;
  }
  const avatarNumber = id => String(id + 1).padStart(2, '0');
  const describe = index => avatars[frame(index)][document.documentElement.lang === 'en' ? 4 : 3];
  const neighbours = new Map();
  // Each 292 × 502 decode costs about 0.56 MiB. Never retain the full set.
  const finePointer = matchMedia('(any-pointer: fine)').matches;
  const smallCache = navigator.deviceMemory <= 2 || !finePointer;
  const cacheLimit = smallCache ? 8 : 20;
  const distant = new WeakSet();
  let direction = 1;
  let shown = 0;
  let requested = 0;
  let revision = 0;
  let browsing;
  // A tiny local strip makes the first steps independent of network latency.
  const instantIds = [75, 1, 2, 3, 131, 132];
  const starter = new Image();
  starter.src = 'data:image/webp;base64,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';
  const initial = buttons[0].querySelector('img');
  const strips = new Map();
  const detailed = !smallCache && !conserveData();
  const stripSize = detailed ? 8 : 16;
  const canDraw = image => image?.complete && image.naturalWidth > 0;
  let press;
  let bubble;
  let hideTimer;

  function decode(image) {
    if (image.decode) return image.decode().then(() => image, () => canDraw(image) ? image : null);
    if (image.complete) return Promise.resolve(canDraw(image) ? image : null);
    return new Promise(resolve => {
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
    });
  }

  function prepare(index, priority = 'low') {
    const id = frame(index);
    if (!id && canDraw(initial)) return Promise.resolve(initial);
    const cached = neighbours.get(id);
    if (cached) {
      // Keep frequently revisited portraits when reversing direction.
      neighbours.delete(id);
      neighbours.set(id, cached);
      if (priority === 'high') cached.image.fetchPriority = 'high';
      return cached.pending;
    }
    const image = new Image(292, 502);
    image.decoding = 'async';
    image.fetchPriority = priority;
    image.draggable = false;
    if (id === greenPortrait) image.classList.add('framed');
    image.src = path + avatarNumber(id) + '.webp' + version;
    const pending = decode(image).then(result => {
      if (!result && neighbours.get(id)?.image === image) neighbours.delete(id);
      return result;
    });
    neighbours.set(id, { image, pending });
    if (neighbours.size > cacheLimit) neighbours.delete(neighbours.keys().next().value);
    return pending;
  }

  function warm() {
    if (browsing || !navigator.onLine || conserveData()) return;
    const next = wrap(requested + direction);
    prepare(next);
    // One small strip is enough for multiple taps, including a reversal.
    if (requested >= 2) loadStrip(Math.floor(frame(next) / stripSize));
  }

  // Desktop strips match the visible portrait at 1x. Touch and metered
  // connections keep the compact set (less than 5 MiB decoded in total).
  function loadStrip(row) {
    let item = strips.get(row);
    if (item) return item.pending;
    const image = new Image();
    image.decoding = 'async';
    image.src = path + 'strip-' + (detailed ? 'd' : '') + row + '.webp' + version;
    item = { image, pending: decode(image).then(result => {
      if (!result) strips.delete(row);
      return result;
    }) };
    strips.set(row, item);
    return item.pending;
  }

  // Wait until a portrait is nearby. A long case need not load the footer on entry.
  if ('IntersectionObserver' in window) {
    let warmed = false;
    const near = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) distant.delete(entry.target);
        else distant.add(entry.target);
      }
      if (warmed || !entries.some(entry => entry.isIntersecting)) return;
      warmed = true;
      if (document.readyState !== 'complete') {
        window.addEventListener('load', () => warm(), { once: true });
        return;
      }
      const idle = () => warm();
      if (window.requestIdleCallback) requestIdleCallback(idle, { timeout: 1400 });
      else setTimeout(idle, 350);
    }, { rootMargin: '480px' });
    buttons.forEach(button => near.observe(button));
  } else warm();

  function draw(button, index, tile) {
    const id = frame(index);
    let image = id === 0 ? initial : neighbours.get(id)?.image;
    let column = 0;
    let width = image?.naturalWidth;
    if (!canDraw(image)) {
      column = instantIds.indexOf(id);
      if (column >= 0 && canDraw(starter)) {
        image = starter;
        width = starter.naturalWidth / instantIds.length;
      } else {
        image = strips.get(Math.floor(id / stripSize))?.image;
        if (!canDraw(image)) return;
        column = id % stripSize;
        width = detailed ? 136 : 72;
      }
    }
    const height = image.naturalHeight;
    tile ||= button.querySelector('canvas');
    if (!tile) {
      tile = document.createElement('canvas');
      tile.width = 136;
      tile.height = 234;
      tile.setAttribute('aria-hidden', 'true');
    }
    const ctx = tile.getContext('2d');
    if (!ctx) return;
    tile.classList.toggle('framed', id === greenPortrait);
    ctx.clearRect(0, 0, tile.width, tile.height);
    ctx.drawImage(image, column * width, 0, width, height, 0, 0, tile.width, tile.height);
    if (!tile.parentElement) {
      button.classList.remove('loading', 'in-view');
      button.prepend(tile);
    }
    return tile;
  }

  function clearPreviews() {
    for (const button of buttons) button.querySelector('canvas')?.remove();
  }

  // Keep the current layers alive while they fade. Selecting Santa again
  // reverses the transition without rebuilding the snow or resetting the frost.
  let stopSnow, thawTimer, santaSelected = false;
  function finishThaw() {
    if (santaSelected) return;
    clearTimeout(thawTimer);
    document.body.classList.remove('snowing', 'thawing');
    stopSnow?.();
    stopSnow = null;
  }

  function winter(active) {
    if (active === santaSelected) return;
    santaSelected = active;
    clearTimeout(thawTimer);
    if (!active) {
      if (reducedMotion.matches) return finishThaw();
      document.body.classList.add('thawing');
      // Allow the 1s fade to finish even if the first paint is delayed.
      thawTimer = setTimeout(finishThaw, 1150);
      return;
    }
    document.body.classList.remove('thawing');
    document.body.classList.add('snowing');
    const src = document.querySelector('.winter')?.dataset.src;
    if (src && !stopSnow) import(src).then(({ mount }) => {
      if (santaSelected && !stopSnow) stopSnow = mount();
    }).catch(() => { /* The CSS caps still work offline without the module. */ });
  }

  // Selection is synchronous. Only the resolution upgrade waits for the network.
  function select(index) {
    const id = frame(index);
    if (home) winter(id === santa);
    if (favicon) {
      const href = id === 0 ? firstFavicon : '/new/media/avatar-favicons/' + avatarNumber(id) + '.png';
      if (favicon.getAttribute('href') !== href) favicon.href = href;
    }
  }

  async function show(index, animate = true) {
    stopBrowsing();
    requested = index;
    const token = ++revision;
    const pending = prepare(index, 'high');
    select(index);
    // The first few previews are embedded. Start the neighbouring desktop
    // strip on intent, even if the selected full-size WebP is still in flight.
    if (detailed && navigator.onLine && index !== 0) {
      loadStrip(Math.floor(frame(wrap(index + direction * 3)) / stripSize));
    }
    let strip;
    const waiting = requestAnimationFrame(() => {
      if (token !== revision || press?.cycling) return;
      for (const button of buttons) {
        if (distant.has(button)) continue;
        const tile = draw(button, index);
        if (!tile && !strip) {
          strip = loadStrip(Math.floor(frame(index) / stripSize));
          strip.then(image => {
            if (!image || token !== revision || settled) return;
            for (const target of buttons) if (!distant.has(target)) draw(target, index);
          });
        }
        if (tile && animate && !reducedMotion.matches && tile.animate) springIn(tile, .94, 1);
      }
    });
    let settled = false;
    let asset = await pending;
    settled = true;
    cancelAnimationFrame(waiting);
    if (token !== revision) return;
    // If the portrait is unavailable, try just its strip. With no connection
    // at all, keep stepping in the chosen direction through known poses.
    let canvas = !asset && draw(buttons[0], index);
    if (!asset && !canvas) {
      await (strip || loadStrip(Math.floor(frame(index) / stripSize)));
      if (token !== revision) return;
      for (let offset = 0; offset < count; offset++) {
        const candidate = wrap(index + offset * direction);
        canvas = draw(buttons[0], candidate);
        if (canvas) {
          requested = index = candidate;
          select(index);
          break;
        }
      }
    }
    if (canvas) {
      asset = new Image(canvas.width, canvas.height);
      asset.src = canvas.toDataURL();
      asset.draggable = false;
      asset.classList.toggle('framed', frame(index) === greenPortrait);
    }
    if (!asset) {
      requested = shown;
      select(shown);
      clearPreviews();
      return;
    }
    shown = index;
    for (const button of buttons) {
      const previous = button.querySelector('img:last-of-type');
      const motion = animate && !reducedMotion.matches && !distant.has(button);
      const previousOpacity = motion && previous?.getAnimations?.().length ? getComputedStyle(previous).opacity : 1;
      const image = asset.cloneNode();
      image.alt = describe(index);
      button.classList.remove('loading', 'in-view');
      const hadPreview = !!button.querySelector('canvas');
      button.replaceChildren(image);
      if (!motion || hadPreview || !image.animate) continue;
      if (previous && previous.src !== image.src) {
        button.prepend(previous);
        previous.animate([{ opacity: previousOpacity }, { opacity: 0 }],
          { duration: 100, easing: 'ease-out', fill: 'forwards' }).onfinish = () => previous.remove();
        image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 115, easing: 'ease-out' });
      }
      springIn(image, .91, 2);
    }
    warm();
  }

  function change(step) {
    direction = step;
    dismiss();
    playSound();
    show(wrap(requested + step));
  }

  // Taps, clicks and keyboard repeats share the same queue. Count every step, but paint
  // at most once per frame and commit the full portrait and favicon on settle.
  const settleDelay = 145;
  const slowDesktopDelay = 300;
  // If the last full portrait has not arrived, keep displaying local poses
  // while the user is browsing. Don't saturate the connection with old choices.
  const catchingUp = () => finePointer && requested !== shown;
  let lastStep = -Infinity;
  let lastStepSound = -Infinity;

  function stopBrowsing() {
    if (!browsing) return;
    clearTimeout(browsing.timer);
    cancelAnimationFrame(browsing.raf);
    browsing = null;
  }

  function paintStep() {
    const session = browsing;
    session.raf = 0;
    if (home && frame(requested) !== santa) winter(false);
    for (const button of buttons) {
      if (!distant.has(button)) draw(button, requested);
    }
    // Santa is the second step, but its file lives in a distant strip.
    // The embedded preview already covers it.
    const row = requested === 1 ? 0 : Math.floor(frame(requested) / stripSize);
    if (session.row !== row) {
      session.row = row;
      loadStrip(row).then(image => {
        if (image && session === browsing && !session.raf) session.raf = requestAnimationFrame(paintStep);
      });
    }
    if (!conserveData()) {
      const next = Math.floor(frame(wrap(requested + direction * 4)) / stripSize);
      if (next !== row) loadStrip(next);
    }
  }

  function browse(step, repeat) {
    const now = performance.now();
    const interval = now - lastStep;
    const delay = catchingUp() && !repeat ? slowDesktopDelay : settleDelay;
    lastStep = now;
    if (!repeat && interval >= delay) {
      lastStepSound = now;
      change(step);
      return;
    }
    direction = step;
    if (!browsing) {
      dismiss();
      ++revision;
      browsing = {};
    }
    requested = wrap(requested + step);
    if (!repeat && interval >= settleDelay) select(requested);
    if (now - lastStepSound >= 100) {
      playSound();
      lastStepSound = now;
    }
    if (!browsing.raf) browsing.raf = requestAnimationFrame(paintStep);
    clearTimeout(browsing.timer);
    browsing.timer = setTimeout(() => show(requested, false), delay);
  }

  function dismiss() {
    if (!bubble) return;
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

  function greet(button, holding = false, update = false) {
    dismiss();
    bubble = button.nextElementSibling;
    const [lang, text, mark] = avatars[frame(requested)];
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
      if (!update) {
        springIn(bubble, .84, 5);
        bubble.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 135, easing: 'ease-out' });
      }
      reveal(phrase, text);
      if (!holding) bubble.animate([{ opacity: 1 }, { opacity: 0 }],
        { duration: 220, delay: 2780, fill: 'forwards', easing: 'ease-in' });
    }
    if (!holding) {
      hideTimer = setTimeout(dismiss, 3000);
      playSound();
    }
  }

  function beginCycle(active) {
    if (active !== press) return;
    const { button } = active;
    let tile;
    stopBrowsing();
    press.cycling = true;
    press.index = shown;
    requested = shown;
    select(shown);
    ++revision;
    clearPreviews();
    greet(button, true);
    const start = performance.now();
    const first = shown;
    // While the finger is held, fill the other strips one at a time. A
    // cancelled hold cannot keep queuing network or decode work.
    const firstRow = Math.floor(frame(first) / stripSize);
    const rows = Math.ceil(avatars.length / stripSize);
    async function fill() {
      for (let i = 0; i < rows && active === press; i++) {
        await loadStrip((firstRow + i) % rows);
      }
    }
    fill();
    const fallback = [0, 1, 2, 3, 4, count - 1];
    // Advance the clock every 5 ms, drawing only the last pose of each display frame.
    function tick(now) {
      if (active !== press) return;
      const elapsed = Math.max(0, now - start);
      const step = Math.floor(elapsed / 5);
      let index = wrap(first + step);
      if (index !== press.index) {
        let painted = draw(button, index, tile);
        if (!painted) {
          index = fallback[(active.fallback || 0) % fallback.length];
          active.fallback = (active.fallback || 0) + 1;
          painted = draw(button, index, tile);
        }
        if (painted) {
          tile = painted;
          press.index = index;
        }
      }
      press.raf = requestAnimationFrame(tick);
    }
    press.raf = requestAnimationFrame(tick);
  }

  function endPress(cancelled = true) {
    if (!press) return;
    const { timer, raf, button, cycling, index } = press;
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    press = null;
    button.classList.remove('is-pressed');
    if (cancelled) {
      dismiss();
      if (cycling) clearPreviews();
    } else if (cycling) {
      // The visible preview is already at the chosen pose. No second spring on decode.
      lastStep = -Infinity;
      show(index, false);
      greet(button, false, true);
    } else browse(1, false);
  }

  for (const button of buttons) {
    let lastTouch = -Infinity;
    button.addEventListener('keydown', () => { lastTouch = -Infinity; });
    button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') warm(); });
    function startPress(event) {
      if (event.button !== 0 || event.isPrimary === false || press) return;
      if (event.pointerType === 'touch') lastTouch = performance.now();
      if (event.pointerType === 'touch' && document.activeElement === button) button.blur();
      dismiss();
      if (!browsing && !catchingUp() && performance.now() - lastStep >= settleDelay && !conserveData()) {
        prepare(wrap(requested + 1), 'high');
      }
      button.classList.add('is-pressed');
      press = { button, id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === 'touch' };
      if (press.touch) press.timer = setTimeout(beginCycle, 500, press);
    }
    button.addEventListener('pointerdown', startPress);
    // Some hybrid browsers emit mouse events alone. Ignore the compatibility
    // mouse sequence after touch and reuse any press already started by pointerdown.
    button.addEventListener('mousedown', event => {
      event.preventDefault();
      if (window.PointerEvent && performance.now() - lastTouch > 600 &&
          !event.sourceCapabilities?.firesTouchEvents) startPress(event);
    });
    button.addEventListener('pointermove', event => {
      // Let the browser cancel a scroll. Finger drift during a hold is harmless.
      if (press?.id !== event.pointerId || !press.touch || press.cycling) return;
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10) endPress();
    });
    function releasePress(event) {
      if (press?.button !== button || press.id !== event.pointerId) return;
      if (press.touch) lastTouch = performance.now();
      const box = button.getBoundingClientRect();
      endPress(event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom);
    }
    button.addEventListener('pointerup', releasePress);
    button.addEventListener('mouseup', releasePress);
    for (const type of ['pointercancel', 'pointerleave', 'mouseleave']) {
      button.addEventListener(type, event => {
        if (press?.button === button && event.pointerId === press.id) endPress();
      });
    }
    button.addEventListener('contextmenu', event => {
      event.preventDefault();
      if (!press?.touch && event.pointerType !== 'touch' && performance.now() - lastTouch > 600) greet(button);
    });
    button.addEventListener('click', event => {
      // Pointerup commits once. A late zero-detail touch click is not a keyboard click.
      if (window.PointerEvent && (event.detail || event.pointerType ||
          event.sourceCapabilities?.firesTouchEvents || performance.now() - lastTouch < 600)) return;
      browse(1, false);
    });
  }

  function reset() {
    lastStep = -Infinity;
    if (browsing) show(requested, false);
    endPress();
    dismiss();
  }
  window.addEventListener('blur', reset);
  window.addEventListener('pagehide', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  document.addEventListener('pointerdown', event => {
    if (press && event.pointerId !== press.id) endPress();
    if (!event.target.closest('.avatar')) dismiss();
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') reset();
    if (!event.ctrlKey || event.shiftKey || event.altKey || event.metaKey ||
        event.target.isContentEditable || event.target.matches?.('input, textarea, select') ||
        document.querySelector('dialog[open]')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    endPress();
    browse(event.key === 'ArrowLeft' ? -1 : 1, event.repeat);
  }, true);

  new MutationObserver(changes => {
    if (changes.some(change => change.attributeName === 'data-theme')) {
      reset();
      if (requested === count - 1) show(requested, false);
      else warm();
    }
    for (const button of buttons) {
      button.querySelector('img:last-of-type').alt = describe(shown);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
})();
