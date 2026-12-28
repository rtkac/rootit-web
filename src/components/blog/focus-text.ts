import type { Locale } from '#/paraglide/runtime'
import type { DemoText } from './earn-demo'

// The article "how to focus and stop scrolling" in every language of the site. English is the source.
// The research claims come from the two pages linked at the end of the article; keep them no stronger than those.

export type FocusArticle = {
  title: string
  description: string
  progress: string
  /** Unit after the number of minutes it takes to read. */
  readTime: string
  intro: string[]
  attention: {
    title: string
    body: string[]
    /** Bars of the graph: the label and the value, for the 2004 and the 2016 to 2020 averages. */
    bars: [[string, string], [string, string]]
    note: string
    after: string
  }
  /** Cards in order: reading, reaching for the phone, notifications, looking things up, scrolling in bed. */
  struggles: { title: string; lead: string; tryLabel: string; items: [string, string][] }
  /** Steps in order: the goal, the phone, the urge, the break. */
  session: { title: string; lead: string; steps: [string, string, string][]; note: string }
  tagline: [string, string]
  /** Settings in order: Focus, Scheduled Summary, App Limits, home screen. */
  settings: { title: string; lead: string; items: [string, string, string][] }
  research: { title: string; body: string[]; stats: [[string, string], [string, string], [string, string]]; takeaway: string }
  /** Rows in order: waking up, queue, lunch, after work, evening, bed. Each is the moment and what to do instead. */
  swaps: { title: string; lead: string; instead: string; items: [string, string][] }
  demo: DemoText & { title: string; lead: string }
  faqTitle: string
  faq: [string, string][]
  sourcesTitle: string
  sources: [string, string]
  moreTitle: string
}

const en: FocusArticle = {
  title: '47 seconds: how to focus again and stop scrolling',
  description:
    'How to focus when your phone keeps winning: what research says about attention span, how to stop scrolling, reduce screen time and replace doomscrolling.',
  progress: 'Reading progress',
  readTime: 'min read',
  intro: [
    'You open your laptop to finish one thing. You check a message, then a video someone sent, then you wonder what the weather is doing on Saturday. The thing is still not finished.',
    'If that sounds like your afternoon, you are far from the only one. Here is what researchers have seen about attention on screens, and how to focus for longer than it takes to refresh a feed.',
  ],
  attention: {
    title: 'What happened to our attention span?',
    body: [
      'Gloria Mark, a professor emerita at the University of California, Irvine, has spent more than 20 years measuring how long people stay on one screen before switching to something else.',
    ],
    bars: [
      ['Study from 2003', '150 seconds'],
      ['Studies from 2016 to 2020', '47 seconds'],
    ],
    note: 'Average time on one screen before switching, as reported by Gloria Mark.',
    after:
      'This does not mean your brain is broken. It measures how often we switch. Mark also found that about half the time nobody interrupts us. We do it ourselves, with a quick search or a peek at social media. That half is where you can start. If a feed is what pulls you away, start with [how to stop doomscrolling](/blog/how-to-stop-doomscrolling).',
  },
  struggles: {
    title: 'Where does your focus go?',
    lead: 'Find the one that sounds most like you. Fix that first and leave the rest for later.',
    tryLabel: 'Try this',
    items: [
      [
        '“I read the same page three times.”',
        'Put your phone in another room and read two pages. Two is enough for today. Add more when it stops feeling like work.',
      ],
      [
        '“My thumb opens the app before I notice.”',
        'Make it harder to get to. Take the app off your home screen, log out, or lock it, so there is a pause where you can choose.',
      ],
      [
        '“One buzz and I am gone.”',
        'Turn off notifications for everything except the people you want to hear from. The rest can wait for a set time.',
      ],
      [
        '“I start working and end up looking something up.”',
        'Keep paper next to you. Write your questions down and look them all up when you take a break.',
      ],
      [
        '“I scroll in bed and tomorrow starts tired.”',
        'Charge the phone outside the bedroom. Put a book or a notebook in the spot where the phone used to be.',
      ],
    ],
  },
  session: {
    title: 'How to start focusing: one session',
    lead: 'You do not need a perfect morning routine. You need one task and a phone that is somewhere else.',
    steps: [
      [
        'Before',
        'Write one line',
        'What do you want to have done by the end? Put the note where you can see it. Mark points out that goals slip out of mind quickly.',
      ],
      ['Start', 'Move the phone', 'Another room is best. A bag across the room is next best. Start with 20 minutes.'],
      [
        'During',
        'Save it for later',
        'When you want to check something, write it on your paper and go back to the task. It will still be there later.',
      ],
      [
        'After',
        'Rest before you are worn out',
        'Stand up, look out of a window, walk for a few minutes. Mark suggests taking breaks before you feel exhausted.',
      ],
    ],
    note: 'Notice when you feel sharp and when you fade. Mark suggests keeping a short diary for a few days, then saving your most important task for your best hours.',
  },
  tagline: ['Your attention is yours.', 'Spend it on something you actually chose.'],
  settings: {
    title: 'How to reduce screen time on your iPhone',
    lead: 'Set these up once, ideally before your first session. The names may differ a little between iOS versions.',
    items: [
      ['Turn on a Focus', 'Settings, Focus', 'Choose who and what may reach you while you work. The rest will not disturb you.'],
      [
        'Bundle notifications',
        'Settings, Notifications, Scheduled Summary',
        'Notifications from the apps you pick arrive together, at times you set.',
      ],
      [
        'Set a daily limit',
        'Settings, Screen Time, App Limits',
        'On some iPhones with iOS 27 it is called Time Allowances. Start with the one app that takes the most.',
      ],
      [
        'Clear the home screen',
        'Hold the app, Remove App, Remove from Home Screen',
        'The app stays in your App Library. You just stop seeing it there.',
      ],
    ],
  },
  research: {
    title: 'What happens when the internet leaves your pocket',
    body: [
      'In a study published in 2025 in PNAS Nexus, 467 people agreed to block mobile internet on their phones for two weeks. Calls and texts still worked, and so did the internet on computers. On a computer test, their ability to hold attention improved.',
      'There is a catch worth knowing. Only 119 people kept the block on for at least 10 of the 14 days. The people taking part also knew the study was about phones, which may have affected the results.',
    ],
    stats: [
      ['467', 'people signed up'],
      ['2 weeks', 'without mobile internet'],
      ['1 in 4', 'kept it up on most days'],
    ],
    takeaway:
      'Our takeaway: cutting everything off at once is hard to stick to. A smaller rule, like locking a few apps until you have done something, is easier to try tonight.',
  },
  swaps: {
    title: 'Replace doomscrolling with something that ends',
    lead: 'A feed has no last page. Each of these does, so you know when you are done. A book is a good one, so here is [how to start reading again](/blog/stop-scrolling-start-reading).',
    instead: 'Instead',
    items: [
      ['You wake up and reach for the phone', 'Open the curtains and drink a glass of water first.'],
      ['You are waiting in a queue', 'Take five slow breaths and look around.'],
      ['You scroll through lunch', 'Read a few pages of a real book.'],
      ['You come home drained', 'Walk around the block before you sit down.'],
      ['The evening disappears', 'Write three lines about your day.'],
      ['You cannot switch off in bed', 'Set out tomorrow’s clothes, then turn off the light.'],
    ],
  },
  demo: {
    title: 'Try it: choose what to focus on',
    lead: 'In Rootit, the apps you pick stay locked until you earn time. Choose Mind or Learn, pick an activity and start the timer. In this demo it runs faster, so you will not wait long.',
    label: 'Rootit demo',
    reset: 'Start again',
    captions: {
      pick: 'Pick Mind or Learn, then an activity.',
      length: 'Choose how long, then start the timer.',
      timer: 'Put the phone down. The timer is sped up in this demo.',
      done: 'Done. Tap Finish.',
      today: 'Your new balance is on Today.',
    },
    questions: {
      focus: 'How long would you like to focus?',
      meditate: 'How long would you like to meditate?',
      journal: 'How long would you like to journal?',
      breathe: 'How long would you like to breathe?',
      draw: 'How long would you like to draw or craft?',
      work: 'How long would you like to work?',
      reading: 'How long would you like to read?',
      study: 'How long would you like to study?',
      practice: 'How long would you like to practice?',
      language: 'How long would you like to practise a language?',
      music: 'How long would you like to enjoy music?',
    },
  },
  faqTitle: 'Questions people ask about focus',
  faq: [
    [
      'How can I focus when I have no motivation?',
      'Make the first step tiny. Open the document and write one sentence, even a clumsy one. Or read one paragraph. Starting is often the hardest part.',
    ],
    [
      'How long should I focus before a break?',
      'There is no number that fits everyone. Gloria Mark advises against one timer for all and suggests taking a break when you notice your attention fading, before you are worn out.',
    ],
    [
      'How do I stop scrolling while studying?',
      'Put the phone out of reach before you open your books. Keep paper nearby for the things you want to look up, and check them in your break.',
    ],
    [
      'Do I have to quit social media to get my attention back?',
      'No. Mark does not recommend going cold turkey. A time limit on the apps that pull you in is a calmer place to start.',
    ],
    [
      'What can replace doomscrolling?',
      'Something small with a clear end: a few pages, a short walk, a message to a friend, five slow breaths. Decide on it before you feel like scrolling.',
    ],
    [
      'Does Rootit block notifications?',
      'Rootit locks the apps you choose until you earn time. For notifications, use a Focus or Scheduled Summary on your iPhone.',
    ],
  ],
  sourcesTitle: 'Sources',
  sources: [
    'University of California: how to sharpen your attention, an interview with Gloria Mark',
    'PNAS Nexus: blocking mobile internet on smartphones improves sustained attention (2025)',
  ],
  moreTitle: 'Keep reading',
}

const ru: FocusArticle = {
  title: '47 секунд: как снова сосредоточиться и перестать листать ленту',
  description:
    'Как сосредоточиться, когда телефон побеждает: что известно о концентрации внимания, как перестать листать, сократить экранное время и заменить думскроллинг.',
  progress: 'Сколько прочитано',
  readTime: 'мин чтения',
  intro: [
    'Открываешь ноутбук, чтобы доделать одно дело. Проверяешь сообщение, потом видео от друга, потом вдруг интересно, какая погода в субботу. А дело так и не сделано.',
    'Знакомо? Так бывает у многих. Вот что исследователи заметили о внимании за экраном и как удержаться на одном деле дольше, чем обновляется лента.',
  ],
  attention: {
    title: 'Что случилось с нашим вниманием?',
    body: [
      'Глория Марк, почётный профессор Калифорнийского университета в Ирвайне, больше 20 лет измеряет, сколько люди остаются на одном экране, прежде чем переключиться.',
    ],
    bars: [
      ['Исследование 2003 года', '150 секунд'],
      ['Исследования 2016–2020 годов', '47 секунд'],
    ],
    note: 'Среднее время на одном экране до переключения, по данным Глории Марк.',
    after:
      'Это не значит, что с твоей головой что-то не так. Цифра показывает, как часто мы переключаемся. Марк также заметила: примерно в половине случаев нас никто не перебивает: мы отвлекаемся сами, на быстрый поиск или соцсети. С этой половины и можно начать. Если отвлекает именно лента, посмотри, [как перестать думскроллить](/blog/how-to-stop-doomscrolling).',
  },
  struggles: {
    title: 'Куда уходит твоё внимание?',
    lead: 'Найди то, что больше всего похоже на тебя. Начни с этого, остальное потом.',
    tryLabel: 'Попробуй',
    items: [
      [
        '«Читаю одну страницу по три раза».',
        'Оставь телефон в другой комнате и прочитай две страницы. На сегодня хватит. Добавляй ещё, когда станет легко.',
      ],
      [
        '«Палец открывает приложение быстрее, чем я это замечаю».',
        'Усложни себе доступ. Убери приложение с главного экрана, выйди из аккаунта или заблокируй, чтобы появилась пауза для выбора.',
      ],
      [
        '«Одно уведомление, и внимание улетело».',
        'Отключи уведомления от всего, кроме людей, которых правда хочется слышать. Остальное подождёт до назначенного часа.',
      ],
      ['«Сажусь работать и лезу что-то гуглить».', 'Держи рядом лист бумаги. Записывай вопросы, а ответы найдёшь в перерыве.'],
      ['«Листаю в кровати и утром встаю без сил».', 'Заряжай телефон вне спальни. А на его место положи книгу или блокнот.'],
    ],
  },
  session: {
    title: 'Как начать фокусироваться шаг за шагом',
    lead: 'Идеальное утро тут не нужно. Нужны одно дело и телефон где-нибудь подальше.',
    steps: [
      [
        'До',
        'Напиши одну строчку',
        'Что должно получиться в конце? Положи записку на видное место. Марк отмечает, что цели быстро вылетают из головы.',
      ],
      ['Старт', 'Убери телефон', 'Лучше всего в другую комнату. Чуть хуже в сумку в дальнем углу. Начни с 20 минут.'],
      ['Во время', 'Оставь на потом', 'Хочется что-то проверить? Запиши на бумаге и вернись к делу. Проверишь потом.'],
      [
        'После',
        'Отдохни, пока силы ещё есть',
        'Встань, посмотри в окно, пройдись пару минут. Марк советует делать перерыв до того, как накроет усталость.',
      ],
    ],
    note: 'Замечай, когда голова ясная, а когда силы на исходе. Марк предлагает несколько дней вести короткий дневник и отдавать главное дело своим лучшим часам.',
  },
  tagline: ['Твоё внимание принадлежит тебе.', 'Отдавай его тому, что выбираешь ты.'],
  settings: {
    title: 'Как сократить экранное время на iPhone',
    lead: 'Настрой это один раз, лучше ещё до того, как сядешь работать. В разных версиях iOS названия могут немного отличаться.',
    items: [
      [
        'Включи фокусирование',
        'Настройки, Фокусирование',
        'Выбери, кто и что может достучаться, пока ты занимаешься делом. Остальные не побеспокоят.',
      ],
      [
        'Собери уведомления в сводку',
        'Настройки, Уведомления, Сводка по расписанию',
        'Выбранные приложения присылают всё разом, в то время, которое ты укажешь.',
      ],
      [
        'Поставь дневной лимит',
        'Настройки, Экранное время, Лимиты приложений',
        'На некоторых iPhone с iOS 27 называется «Лимиты времени». Начни с самого прожорливого приложения.',
      ],
      [
        'Разгрузи главный экран',
        'Зажми значок, Удалить приложение, Убрать с экрана «Домой»',
        'Приложение останется в библиотеке. Просто перестанет маячить перед глазами.',
      ],
    ],
  },
  research: {
    title: 'Что будет, если убрать интернет из кармана',
    body: [
      'В исследовании, опубликованном в 2025 году в PNAS Nexus, 467 человек согласились на две недели отключить мобильный интернет. Звонки и сообщения работали, интернет на компьютере тоже. В компьютерном тесте способность удерживать внимание у них стала лучше.',
      'Есть важная оговорка. Только 119 человек держали блокировку хотя бы 10 дней из 14. К тому же участники знали, что исследование про телефоны, и это могло повлиять на результат.',
    ],
    stats: [
      ['467', 'человек записались'],
      ['2 недели', 'без мобильного интернета'],
      ['1 из 4', 'держались большую часть дней'],
    ],
    takeaway:
      'Наш вывод: отказаться от всего сразу и продержаться трудно. Правило поменьше, например несколько заблокированных приложений, пока не сделано дело, проще попробовать уже сегодня вечером.',
  },
  swaps: {
    title: 'Замени думскроллинг тем, что заканчивается',
    lead: 'У ленты нет последней страницы. У этих дел она есть, и понятно, когда пора остановиться. Книга тоже подходит: вот [как снова начать читать](/blog/stop-scrolling-start-reading).',
    instead: 'Вместо этого',
    items: [
      ['Глаза открылись, а рука уже ищет телефон', 'Сначала открой шторы и выпей стакан воды.'],
      ['Стоишь в очереди', 'Сделай пять медленных вдохов и посмотри вокруг.'],
      ['Обедаешь, листая ленту', 'Прочитай несколько страниц настоящей книги.'],
      ['Приходишь домой без сил', 'Обойди квартал, прежде чем сесть.'],
      ['Вечер куда-то исчезает', 'Напиши три строчки о своём дне.'],
      ['В кровати никак не отключиться', 'Приготовь одежду на завтра и выключи свет.'],
    ],
  },
  demo: {
    title: 'Попробуй: выбери, на чём сосредоточиться',
    lead: 'В Rootit выбранные приложения заблокированы, пока ты не заработаешь время. Открой «Разум» или «Учёбу», выбери занятие и запусти таймер. В этом демо он идёт быстрее, так что долго ждать не придётся.',
    label: 'Демо Rootit',
    reset: 'Начать заново',
    captions: {
      pick: 'Выбери «Разум» или «Учёбу», потом занятие.',
      length: 'Выбери длительность и запусти таймер.',
      timer: 'Отложи телефон. В демо таймер ускорен.',
      done: 'Готово. Нажми «Завершить».',
      today: 'Новый баланс виден на «Сегодня».',
    },
    questions: {
      focus: 'Как долго ты хочешь сосредоточиться?',
      meditate: 'Как долго ты хочешь медитировать?',
      journal: 'Как долго ты хочешь вести дневник?',
      breathe: 'Как долго ты хочешь делать дыхательные практики?',
      draw: 'Как долго ты хочешь рисовать или мастерить?',
      work: 'Как долго ты хочешь работать?',
      reading: 'Как долго ты хочешь читать?',
      study: 'Как долго ты хочешь учиться?',
      practice: 'Как долго ты хочешь практиковаться?',
      language: 'Как долго ты хочешь изучать язык?',
      music: 'Как долго ты хочешь заниматься музыкой?',
    },
  },
  faqTitle: 'Частые вопросы о концентрации',
  faq: [
    [
      'Как сосредоточиться, если нет никакой мотивации?',
      'Сделай первый шаг крошечным. Открой документ и напиши одно предложение, пусть даже корявое. Или прочитай один абзац. Часто труднее всего начать.',
    ],
    [
      'Сколько работать до перерыва?',
      'Единого для всех числа нет. Глория Марк не советует один таймер на всех и предлагает отдыхать, когда внимание начинает угасать, до полной усталости.',
    ],
    [
      'Как перестать листать во время учёбы?',
      'Убери телефон подальше до того, как откроешь учебник. Держи рядом бумагу для всего, что хочется посмотреть, и проверяй в перерыве.',
    ],
    [
      'Нужно ли бросать соцсети, чтобы вернуть внимание?',
      'Нет. Марк не советует рубить с плеча. Спокойнее начать с лимита на те приложения, которые затягивают.',
    ],
    [
      'Чем заменить думскроллинг?',
      'Чем-то небольшим с понятным концом: несколько страниц, короткая прогулка, сообщение другу, пять медленных вдохов. Реши заранее, до того как потянет листать.',
    ],
    [
      'Rootit блокирует уведомления?',
      'Rootit блокирует выбранные приложения, пока ты не заработаешь время. Для уведомлений есть фокусирование и сводка по расписанию в iPhone.',
    ],
  ],
  sourcesTitle: 'Источники',
  sources: [
    'Калифорнийский университет: интервью с Глорией Марк о внимании (на английском)',
    'PNAS Nexus: блокировка мобильного интернета и устойчивое внимание, 2025 (на английском)',
  ],
  moreTitle: 'Читать дальше',
}

const cs: FocusArticle = {
  title: '47 sekund: jak se zase soustředit a přestat scrollovat',
  description:
    'Jak se soustředit, když pokaždé vyhraje telefon: co víme o udržení pozornosti, jak přestat scrollovat, omezit čas u obrazovky a nahradit doomscrolling.',
  progress: 'Kolik máš přečteno',
  readTime: 'min čtení',
  intro: [
    'Otevřeš notebook a chceš jen dodělat jednu věc. Zkontroluješ zprávu, pak video od kamaráda, pak tě napadne, jaké bude v sobotu počasí. A ta věc pořád není hotová.',
    'Pokud tak vypadá tvoje odpoledne, rozhodně v tom nejsi jen ty. Pojďme se podívat, co vědci zjistili o pozornosti u obrazovek a jak u jedné věci vydržet déle, než trvá obnovit feed.',
  ],
  attention: {
    title: 'Co se stalo s naší pozorností?',
    body: [
      'Gloria Mark, emeritní profesorka Kalifornské univerzity v Irvine, už přes 20 let měří, jak dlouho lidé zůstanou u jedné obrazovky, než přeskočí jinam.',
    ],
    bars: [
      ['Studie z roku 2003', '150 sekund'],
      ['Studie z let 2016 až 2020', '47 sekund'],
    ],
    note: 'Průměrný čas na jedné obrazovce před přepnutím, jak ho uvádí Gloria Mark.',
    after:
      'Neznamená to, že je s tebou něco v nepořádku. Číslo ukazuje, jak často přepínáme. Mark si také všimla, že asi v polovině případů se vyrušíme sami, třeba rychlým hledáním nebo nakouknutím na sítě. U téhle poloviny můžeš začít. Pokud tě odvádí hlavně feed, podívej se, [jak přestat s doomscrollingem](/blog/how-to-stop-doomscrolling).',
  },
  struggles: {
    title: 'Kam ti mizí soustředění?',
    lead: 'Najdi to, co ti sedí nejvíc. Začni tím a zbytek nech na později.',
    tryLabel: 'Zkus tohle',
    items: [
      [
        '„Čtu tu samou stránku třikrát.“',
        'Nech telefon v jiné místnosti a přečti dvě stránky. Pro dnešek to stačí. Přidej, až to přestane být dřina.',
      ],
      [
        '„Palec otevře aplikaci dřív, než si toho všimnu.“',
        'Ztiž si přístup. Odstraň aplikaci z plochy, odhlas se nebo ji zamkni, ať vznikne pauza, ve které si můžeš vybrat.',
      ],
      ['„Jedno cinknutí a jsem pryč.“', 'Vypni upozornění od všeho, co není člověk, kterého chceš slyšet. Zbytek počká na určenou hodinu.'],
      ['„Začnu pracovat a skončím u hledání něčeho jiného.“', 'Měj vedle sebe papír. Otázku si zapiš a všechno vyhledej až o přestávce.'],
      ['„Scrolluju v posteli a ráno nemůžu vstát.“', 'Nabíjej telefon mimo ložnici. Na jeho místo si dej knížku nebo sešit.'],
    ],
  },
  session: {
    title: 'Jak se začít soustředit krok za krokem',
    lead: 'Dokonalé ráno nepotřebuješ. Stačí jeden úkol a telefon někde jinde.',
    steps: [
      [
        'Předtím',
        'Napiš jednu větu',
        'Co chceš mít na konci hotové? Lístek si dej někam, kde ho uvidíš. Mark upozorňuje, že na své cíle rychle zapomínáme.',
      ],
      [
        'Start',
        'Přesuň telefon',
        'Nejlepší je dát ho do jiné místnosti. Když to nejde, schovej ho do tašky na druhém konci pokoje. Začni třeba s 20 minutami.',
      ],
      [
        'Během',
        'Nutkání odlož na později',
        'Napadne tě něco zkontrolovat? Zapiš si to na papír a pokračuj v práci. Podíváš se na to potom.',
      ],
      [
        'Potom',
        'Odpočiň si dřív, než dojdou síly',
        'Vstaň, podívej se z okna, projdi se pár minut. Mark radí dát si přestávku dřív, než tě přemůže únava.',
      ],
    ],
    note: 'Všímej si, kdy ti to nejlíp myslí a kdy už jsi bez energie. Mark doporučuje pár dní si psát krátký deník a nejdůležitější úkol nechat na své nejlepší hodiny.',
  },
  tagline: ['Tvoje pozornost patří tobě.', 'Věnuj ji tomu, co si opravdu vybereš.'],
  settings: {
    title: 'Jak omezit čas u obrazovky na iPhonu',
    lead: 'Nastav si to jednou, ideálně ještě než se poprvé pustíš do práce. Názvy se mezi verzemi iOS mohou trochu lišit.',
    items: [
      ['Zapni soustředění', 'Nastavení, Soustředění', 'Vyber, kdo a co tě smí zastihnout při práci. Ostatní tě nebudou rušit.'],
      [
        'Nech si upozornění chodit najednou',
        'Nastavení, Oznámení, Plánovaný souhrn',
        'Upozornění z vybraných aplikací přijdou najednou, v časech, které určíš.',
      ],
      [
        'Nastav denní limit',
        'Nastavení, Čas u obrazovky, Limity pro aplikace',
        'Na některých iPhonech s iOS 27 se jmenuje Vymezený čas. Začni aplikací, která bere nejvíc.',
      ],
      ['Ukliď plochu', 'Podrž ikonu, Odstranit aplikaci, Odebrat z plochy', 'Aplikace zůstane v knihovně. Jen ti přestane být na očích.'],
    ],
  },
  research: {
    title: 'Co se stane, když internet zmizí z kapsy',
    body: [
      'Ve studii zveřejněné v roce 2025 v časopise PNAS Nexus souhlasilo 467 lidí, že si na dva týdny zablokují mobilní internet. Volání a zprávy fungovaly dál, internet na počítači také. V počítačovém testu se jim zlepšila schopnost udržet pozornost.',
      'Jedna věc stojí za zmínku. Jen 119 lidí mělo blokování zapnuté aspoň 10 ze 14 dní. Účastníci navíc věděli, že studie je o telefonech, což mohlo výsledky ovlivnit.',
    ],
    stats: [
      ['467', 'lidí se přihlásilo'],
      ['2 týdny', 'bez mobilního internetu'],
      ['1 ze 4', 'vydržel po většinu dní'],
    ],
    takeaway:
      'Co si z toho bereme: vzdát se všeho naráz a vydržet u toho je těžké. Menší pravidlo, třeba pár aplikací zamčených, dokud něco neuděláš, můžeš zkusit už dnes večer.',
  },
  swaps: {
    title: 'Nahraď doomscrolling něčím, co má konec',
    lead: 'Feed nemá poslední stránku. Tyhle věci ji mají, takže víš, kdy je hotovo. Dobrá volba je kniha, tady je návod, [jak se vrátit ke čtení](/blog/stop-scrolling-start-reading).',
    instead: 'Místo toho',
    items: [
      ['Probudíš se a saháš po telefonu', 'Nejdřív roztáhni závěsy a vypij sklenici vody.'],
      ['Stojíš ve frontě', 'Pětkrát se pomalu nadechni a rozhlédni se.'],
      ['U oběda projíždíš feed', 'Přečti si pár stránek opravdové knihy.'],
      ['Přijdeš domů bez energie', 'Než si sedneš, projdi se kolem domu.'],
      ['Večer se někam vypaří', 'Napiš tři řádky o svém dni.'],
      ['V posteli nejde vypnout', 'Nachystej si oblečení na zítra a zhasni.'],
    ],
  },
  demo: {
    title: 'Vyzkoušej: vyber si, na co se soustředit',
    lead: 'V Rootitu zůstanou vybrané aplikace zamčené, dokud si nevyděláš čas. Otevři Mysl nebo Učení, vyber aktivitu a spusť časovač. V této ukázce běží rychleji, takže nebudeš dlouho čekat.',
    label: 'Ukázka Rootitu',
    reset: 'Začít znovu',
    captions: {
      pick: 'Vyber Mysl nebo Učení a pak aktivitu.',
      length: 'Zvol délku a spusť časovač.',
      timer: 'Odlož telefon. V ukázce je časovač zrychlený.',
      done: 'Hotovo. Klepni na Dokončit.',
      today: 'Nový zůstatek najdeš na obrazovce Dnes.',
    },
    questions: {
      focus: 'Jak dlouho se chceš soustředit?',
      meditate: 'Jak dlouho chceš meditovat?',
      journal: 'Jak dlouho chceš psát deník?',
      breathe: 'Jak dlouho chceš cvičit dýchání?',
      draw: 'Jak dlouho chceš kreslit nebo tvořit?',
      work: 'Jak dlouho chceš pracovat?',
      reading: 'Jak dlouho chceš číst?',
      study: 'Jak dlouho se chceš učit?',
      practice: 'Jak dlouho chceš cvičit?',
      language: 'Jak dlouho se chceš učit jazyk?',
      music: 'Jak dlouho se chceš věnovat hudbě?',
    },
  },
  faqTitle: 'Časté otázky o soustředění',
  faq: [
    [
      'Jak se soustředit, když nemám žádnou motivaci?',
      'Udělej první krok maličký. Otevři dokument a napiš jednu větu, klidně i kostrbatou. Nebo přečti jeden odstavec. Nejtěžší bývá začít.',
    ],
    [
      'Jak dlouho pracovat před přestávkou?',
      'Jedno číslo pro všechny neexistuje. Gloria Mark nedoporučuje jeden časovač pro každého a radí odpočinout si, když cítíš, že pozornost slábne, ještě před vyčerpáním.',
    ],
    [
      'Jak přestat scrollovat při učení?',
      'Než otevřeš učebnici, dej telefon z dosahu. Na věci, které chceš vyhledat, měj po ruce papír a podívej se na ně o přestávce.',
    ],
    [
      'Musím kvůli pozornosti skončit se sociálními sítěmi?',
      'Ne. Mark nedoporučuje utnout to ze dne na den. Klidnější začátek je časový limit na aplikace, které tě vtahují.',
    ],
    [
      'Čím nahradit doomscrolling?',
      'Něčím malým s jasným koncem: pár stránek, krátká procházka, zpráva kamarádovi, pět pomalých nádechů. Rozhodni se dřív, než dostaneš chuť scrollovat.',
    ],
    [
      'Blokuje Rootit upozornění?',
      'Rootit zamyká aplikace, které vybereš, dokud si nevyděláš čas. Na upozornění použij v iPhonu soustředění nebo plánovaný souhrn.',
    ],
  ],
  sourcesTitle: 'Zdroje',
  sources: [
    'Kalifornská univerzita: rozhovor s Glorií Mark o pozornosti (anglicky)',
    'PNAS Nexus: blokování mobilního internetu a trvalá pozornost, 2025 (anglicky)',
  ],
  moreTitle: 'Čti dál',
}

export const FOCUS: Record<Locale, FocusArticle> = { en, ru, cs }
