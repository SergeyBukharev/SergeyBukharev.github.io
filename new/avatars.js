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
  const smallCache = navigator.deviceMemory <= 2 || !matchMedia('(any-pointer: fine)').matches;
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
  const stripSize = 16;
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

  // Fetch only a small group of neighbouring poses when a gesture needs it.
  // All nine decoded strips together use less than 5 MiB.
  function loadStrip(row) {
    let item = strips.get(row);
    if (item) return item.pending;
    const image = new Image();
    image.decoding = 'async';
    image.src = path + 'strip-' + row + '.webp' + version;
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
    const strip = strips.get(Math.floor(id / stripSize))?.image;
    let image = strip, width = 72, height = 124, column = id % stripSize;
    if (!canDraw(strip)) {
      const cached = id === 0 ? initial : neighbours.get(id)?.image;
      if (canDraw(cached)) {
        image = cached;
        column = 0;
        width = image.naturalWidth;
        height = image.naturalHeight;
      } else {
        column = instantIds.indexOf(id);
        if (column < 0 || !canDraw(starter)) return;
        image = starter;
        width = 64;
        height = 110;
      }
    }
    tile ||= button.querySelector('canvas');
    if (!tile) {
      tile = document.createElement('canvas');
      tile.width = 72;
      tile.height = 124;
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

  let stopSnow;
  function winter(active) {
    document.body.classList.toggle('snowing', active);
    if (!active) {
      stopSnow?.();
      stopSnow = null;
      return;
    }
    const src = document.querySelector('.winter')?.dataset.src;
    if (src && !stopSnow) import(src).then(({ mount }) => {
      if (!stopSnow && document.body.classList.contains('snowing')) stopSnow = mount();
    }).catch(() => { /* The CSS caps still work offline without the module. */ });
  }

  async function show(index, animate = true) {
    stopBrowsing();
    requested = index;
    const token = ++revision;
    const pending = prepare(index, 'high');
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
      clearPreviews();
      return;
    }
    shown = index;
    if (home) winter(frame(index) === santa);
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
    if (favicon) {
      const id = frame(shown);
      const href = id === 0 ? firstFavicon : '/new/media/avatar-favicons/' + avatarNumber(id) + '.png';
      if (favicon.getAttribute('href') !== href) favicon.href = href;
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
    const rapid = repeat || now - lastStep < settleDelay;
    lastStep = now;
    if (!rapid) {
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
    if (now - lastStepSound >= 100) {
      playSound();
      lastStepSound = now;
    }
    if (!browsing.raf) browsing.raf = requestAnimationFrame(paintStep);
    clearTimeout(browsing.timer);
    browsing.timer = setTimeout(() => show(requested, false), settleDelay);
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
      if (!browsing && performance.now() - lastStep >= settleDelay && !conserveData()) {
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
