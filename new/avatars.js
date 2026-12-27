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
    element.animate(frames, { duration: 440 });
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
  const cacheLimit = smallCache ? 10 : 32;
  const steps = [1, -1, 2, -2];
  const distant = new WeakSet();
  let direction = 1;
  let shown = 0;
  let requested = 0;
  let revision = 0;
  let preview, ready = false;
  let press;
  let bubble;
  let hideTimer;

  function prepare(index, priority = 'low') {
    const id = frame(index);
    const cached = neighbours.get(id);
    if (cached) {
      // Keep frequently revisited portraits when reversing direction.
      neighbours.delete(id);
      neighbours.set(id, cached);
      return cached;
    }
    const image = new Image(292, 502);
    image.decoding = 'async';
    image.fetchPriority = priority;
    image.draggable = false;
    if (id === greenPortrait) image.classList.add('framed');
    image.src = path + avatarNumber(id) + '.webp' + version;
    const pending = image.decode().then(() => image, () => {
      if (neighbours.get(id) === pending) neighbours.delete(id);
      return null;
    });
    neighbours.set(id, pending);
    if (neighbours.size > cacheLimit) neighbours.delete(neighbours.keys().next().value);
    return pending;
  }

  function warm(engaged = false) {
    // Warm one tap ahead. The atlas is only useful once someone interacts.
    if (!engaged && !preview) {
      if (navigator.onLine && !conserveData()) prepare(wrap(requested + direction));
      return;
    }
    if (!conserveData()) {
      for (const step of steps) prepare(wrap(requested + step * direction));
    }
    if (!engaged || preview) return;
    for (const sound of sounds) sound.preload = 'auto';
    loadPreview();
  }

  function loadPreview() {
    preview = new Image();
    preview.fetchPriority = 'auto';
    preview.src = path + 'preview.webp' + version;
    preview.decode().then(() => { ready = true; }, () => { preview = null; });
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

  // A single WebP atlas keeps rapid taps and touch holds independent of the network.
  function draw(button, index, fallback, tile) {
    if (!ready && !fallback) return;
    const id = frame(index);
    tile ||= button.querySelector('canvas');
    if (!tile) {
      tile = document.createElement('canvas');
      tile.width = 112;
      tile.height = 192;
      tile.setAttribute('aria-hidden', 'true');
      button.append(tile);
    }
    tile.classList.toggle('framed', id === greenPortrait);
    const ctx = tile.getContext('2d');
    ctx.clearRect(0, 0, 112, 192);
    if (fallback) ctx.drawImage(fallback, 0, 0, 112, 192);
    else ctx.drawImage(preview, id % 12 * 112, Math.floor(id / 12) * 192, 112, 192, 0, 0, 112, 192);
    return tile;
  }

  function clearPreviews() {
    for (const button of buttons) button.querySelector('canvas')?.remove();
  }

  async function show(index, animate = true) {
    stopBrowsing();
    requested = index;
    const token = ++revision;
    const pending = prepare(index, 'high');
    const waiting = requestAnimationFrame(() => {
      if (token === revision && !press?.cycling) buttons.forEach(button => draw(button, index));
    });
    let asset = await pending;
    cancelAnimationFrame(waiting);
    if (token !== revision) return;
    // Offline, use the same small portrait atlas as the long-press animation.
    if (!asset && ready) {
      const canvas = draw(buttons[0], index);
      asset = new Image(112, 192);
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
    if (home) document.body.classList.toggle('snowing', frame(index) === santa);
    for (const button of buttons) {
      const previous = button.querySelector('img:last-of-type');
      const motion = animate && !reducedMotion.matches && !distant.has(button);
      const previousOpacity = motion && previous?.getAnimations?.().length ? getComputedStyle(previous).opacity : 1;
      const image = asset.cloneNode();
      image.alt = describe(index);
      button.classList.remove('loading', 'in-view');
      const hadPreview = !!button.querySelector('canvas');
      button.replaceChildren(image);
      if (!motion || !image.animate) continue;
      if (!hadPreview && previous && previous.src !== image.src) {
        button.prepend(previous);
        previous.animate([{ opacity: previousOpacity }, { opacity: 0 }],
          { duration: 155, easing: 'ease-out', fill: 'forwards' }).onfinish = () => previous.remove();
        image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 175, easing: 'ease-out' });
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

  // Reuse the hold animation's atlas while browsing. Count every key, but paint
  // at most once per frame and commit the full portrait and favicon on settle.
  const settleDelay = 125;
  let browsing;
  let lastKey = -Infinity;
  let lastKeySound = -Infinity;

  function stopBrowsing() {
    if (!browsing) return;
    clearTimeout(browsing.timer);
    cancelAnimationFrame(browsing.raf);
    browsing = null;
  }

  async function paintStep(time) {
    const session = browsing;
    session.raf = 0;
    const index = requested;
    let fallback;
    if (!ready) {
      // A slow or unavailable atlas must not queue one request per key.
      if (session.loading || time < session.nextLoad) return;
      const step = direction;
      session.loading = true;
      session.nextLoad = time + 90;
      fallback = await prepare(index, 'high');
      session.loading = false;
      // Show the latest completed frame even if more keys arrived during the
      // fetch. Never paint over a reversal, the atlas or the final portrait.
      if (session !== browsing || step !== direction || ready || !fallback) return;
    }
    for (const button of buttons) {
      if (!distant.has(button)) draw(button, index, fallback);
    }
  }

  function browse(step, repeat) {
    const now = performance.now();
    const rapid = repeat || now - lastKey < settleDelay;
    lastKey = now;
    if (!rapid) {
      lastKeySound = now;
      change(step);
      return;
    }
    direction = step;
    if (!browsing) {
      dismiss();
      ++revision;
      browsing = { nextLoad: 0 };
      if (!preview && !conserveData()) loadPreview();
    }
    requested = wrap(requested + step);
    if (now - lastKeySound >= 100) {
      playSound();
      lastKeySound = now;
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
    press.cycling = true;
    press.index = shown;
    requested = shown;
    ++revision;
    clearPreviews();
    greet(button, true);
    const start = performance.now();
    const first = shown;
    // On slow connections start with the neighbours already decoded for ordinary taps.
    const available = [];
    if (!ready) {
      for (const step of [0, ...steps]) {
        const index = wrap(first + step);
        prepare(index).then(image => { if (image) available.push({ index, image }); });
      }
    }
    // Advance the clock every 5 ms, drawing only the last pose of each display frame.
    function tick(now) {
      if (active !== press) return;
      const elapsed = Math.max(0, now - start);
      const step = Math.floor(elapsed / 5);
      const fallback = !ready && available.length ? available[step % available.length] : null;
      const index = fallback ? fallback.index : wrap(first + step);
      if ((ready || fallback) && index !== press.index) {
        press.index = index;
        tile = draw(button, index, fallback?.image, tile);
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
      show(index, false);
      greet(button, false, true);
    } else change(1);
  }

  for (const button of buttons) {
    let lastTouch = -Infinity;
    // Mobile browsers may synthesize a mouse press after pointerup.
    button.addEventListener('mousedown', event => event.preventDefault());
    button.addEventListener('keydown', () => { lastTouch = -Infinity; });
    button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') warm(); });
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary || press) return;
      if (browsing) show(requested, false);
      if (event.pointerType === 'touch' && document.activeElement === button) button.blur();
      dismiss();
      warm(true);
      button.classList.add('is-pressed');
      press = { button, id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === 'touch' };
      if (press.touch) press.timer = setTimeout(beginCycle, 500, press);
    });
    button.addEventListener('pointermove', event => {
      // Let the browser cancel a scroll. Finger drift during a hold is harmless.
      if (press?.id !== event.pointerId || !press.touch || press.cycling) return;
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10) endPress();
    });
    button.addEventListener('pointerup', event => {
      if (press?.id !== event.pointerId) return;
      if (press.touch) lastTouch = performance.now();
      const box = button.getBoundingClientRect();
      endPress(event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom);
    });
    for (const type of ['pointercancel', 'pointerleave']) {
      button.addEventListener(type, event => {
        if (event.pointerId === press?.id) endPress();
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
      change(1);
    });
  }

  function reset() {
    lastKey = -Infinity;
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
      else if (preview) warm();
    }
    for (const button of buttons) {
      button.querySelector('img:last-of-type').alt = describe(shown);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
})();
