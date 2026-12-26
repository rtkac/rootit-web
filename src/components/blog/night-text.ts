import type { Locale } from '#/paraglide/runtime'
import type { DemoText } from './earn-demo'
import type { Forms } from './reading-text'

// The article "can't stop scrolling at night? start winding down" in every language of the site. English is the source.
// Every number comes from a source linked at the end of the article; keep the claims no stronger than those.
// Rootit has no bedtime schedule: the chosen apps are locked at any hour until minutes are spent. Do not promise a night mode.

export type NightArticle = {
  title: string
  metaTitle: string
  description: string
  progress: string
  /** Unit after the number of minutes it takes to read. */
  readTime: string
  /** The slider in the banner: minutes in bed with the phone, as nights of sleep a year. */
  cost: { label: string; unit: string; nights: Forms; result: string; moon: string; plan: string }
  intro: string[]
  app: { title: string; steps: [string, string, string]; demo: string }
  why: { title: string; body: string[] }
  revenge: { title: string; body: string[] }
  sleep: { title: string; lead: string; stats: [string, string][]; after: string }
  plan: {
    title: string
    lead: string
    label: string
    /** Title and text, in the order of STEPS in night-widgets.tsx. */
    steps: [[string, string], [string, string], [string, string], [string, string], [string, string]]
    copy: string
    copied: string
    note: string
  }
  swaps: { title: string; lead: string; items: [string, string, string][] }
  tagline: [string, string]
  ending: string
  /** The questions of the activities are the breathing article's. */
  demo: Omit<DemoText, 'questions'> & { title: string; lead: string }
  faqTitle: string
  faq: [string, string][]
  sourcesTitle: string
  sources: [string, string]
  disclaimer: string
  moreTitle: string
}

const en: NightArticle = {
  title: 'Can’t stop scrolling at night? Start winding down',
  metaTitle: 'How to stop scrolling at night: a 30 minute plan',
  description:
    'Tired, in bed and still scrolling? Here is how to stop scrolling at night, why you do it, and a 30 minute wind down routine you can set to your own bedtime.',
  progress: 'Reading progress',
  readTime: 'min read',
  cost: {
    label: 'How long do you scroll in bed?',
    unit: 'min',
    nights: { one: 'night', other: 'nights' },
    result: 'of sleep a year, if you do it every day',
    moon: 'One moon is one night of 8 hours.',
    plan: 'Plan my evening',
  },
  intro: [
    'It is ten past midnight. You were tired an hour ago. Now you are watching a stranger clean a carpet, and you have to be up at seven.',
    'To stop scrolling at night, give your phone a bedtime 30 minutes before your own. Put it on a charger outside the bedroom, write down what is on your mind for tomorrow, and do something slow until lights out.',
  ],
  app: {
    title: 'Where Rootit comes in',
    steps: [
      'The apps you pick stay locked, even at midnight.',
      'Start the Wind down timer and leave the phone on its charger.',
      'The minutes you earn will still be there tomorrow.',
    ],
    demo: 'Try the demo',
  },
  why: {
    title: 'Why do I scroll at night when I am tired?',
    body: [
      'Because it is the easiest thing left to do. Getting up, brushing your teeth and turning off the light all take a little effort, and by then you have none. The feed asks for one thumb.',
      'It also has no last page, so nothing tells you the evening is over. There are [ways to stop doomscrolling](/blog/how-to-stop-doomscrolling) at any hour, but the night needs an ending you set yourself.',
    ],
  },
  revenge: {
    title: 'What is revenge bedtime procrastination?',
    body: [
      'Revenge bedtime procrastination means staying up late on purpose to get back the free time your day did not give you. You know you will pay for it in the morning, and you do it anyway.',
      'The plainer term is bedtime procrastination: not going to bed when you meant to, although nothing is stopping you.',
      'If that is you, the wish for some time of your own is fair. Try taking it earlier. Half an hour at nine with something you love beats two hours at midnight with something you will not remember.',
    ],
  },
  sleep: {
    title: 'Does scrolling in bed ruin your sleep?',
    lead: 'The two do go together. In a 2022 survey of 45,202 students in Norway, each extra hour on a screen in bed came with:',
    stats: [
      ['24 min', 'less sleep'],
      ['59%', 'higher odds of insomnia symptoms'],
    ],
    after:
      'A survey cannot say which causes which. Maybe people who cannot sleep pick up the phone. It made little difference whether they were on social media or watching something. People notice it themselves, too: in a 2025 survey, 38% of American adults said that reading news on a phone or tablet before bed makes them sleep worse.',
  },
  plan: {
    title: 'A 30 minute wind down routine',
    lead: 'Set the time you want the lights out, and the rest falls into place.',
    label: 'Lights out at',
    steps: [
      ['Warm shower, if you feel like it', 'Ten minutes will do. Let the day rinse off.'],
      ['Phone goes to bed', 'Set your alarm, then put it on a charger outside the bedroom.'],
      ['Write a list for tomorrow', 'Five minutes, on paper. Be specific: “email Anna about the invoice”.'],
      ['Do something slow', 'Read, stretch, fold the laundry. Keep the lights low.'],
      ['Lights out', 'Anything left can wait until morning.'],
    ],
    copy: 'Copy tonight’s plan',
    copied: 'Copied',
    note: 'It fits what the American Academy of Sleep Medicine advises in 2026: switch off screens 30 to 60 minutes before bed, leave the phone in another room and do something calm, like reading, journaling or a warm shower.',
  },
  swaps: {
    title: 'What to do instead of scrolling in bed',
    lead: 'Start with what is keeping you up.',
    items: [
      ['My head is full', 'Empty it onto paper', 'A list for tomorrow, one line each. No need to solve anything.'],
      [
        'I am tense',
        'Slow your breathing',
        'Five minutes is plenty. Here is [an easy breathing technique](/blog/stop-scrolling-start-breathing).',
      ],
      [
        'I am bored',
        'Read one page',
        'Pick a book you like, on paper. Here is [how to swap scrolling for reading](/blog/stop-scrolling-start-reading).',
      ],
      ['I want time for myself', 'Take it before bed', 'Tea, a bath, an album from start to finish. Put it in your evening on purpose.'],
      ['I feel lonely', 'Call someone earlier', 'Ten minutes with a friend after dinner. A feed is no substitute.'],
    ],
  },
  tagline: ['Give your phone a bedtime.', 'Then go and keep yours.'],
  ending: 'Tonight, just move the charger out of the bedroom. You can do the rest tomorrow.',
  demo: {
    title: 'Try it: wind down and earn time',
    lead: 'In Rootit, the apps you pick stay locked until you earn time. Choose Wind down or another Rest activity and start the timer. In this demo it runs faster.',
    label: 'Rootit demo',
    reset: 'Start again',
    captions: {
      pick: 'Pick Wind down or another activity.',
      length: 'Choose how long, then start the timer.',
      timer: 'Put the phone down. The timer is sped up in this demo.',
      done: 'Done. Tap Finish.',
      today: 'Your new balance is on Today. Save it for tomorrow.',
    },
  },
  faqTitle: 'Questions about scrolling at night',
  faq: [
    [
      'How do I stop scrolling at night?',
      'Put your phone on a charger outside the bedroom 30 minutes before you want to sleep, and have something else ready by the bed. If that feels like too much, move the charger tonight and change nothing else.',
    ],
    [
      'How long before bed should I put my phone away?',
      'The American Academy of Sleep Medicine says 30 to 60 minutes. Start with 30. If that feels long, begin with ten and add more next week.',
    ],
    [
      'What if my phone is my alarm?',
      'Use a cheap alarm clock, or leave the phone in the hall with the sound on. You will hear it, and you will have to get up to turn it off.',
    ],
    [
      'What should I do if I wake up at 3 a.m. and want to scroll?',
      'Leave the phone where it is. If sleep does not come back, get up, do something quiet in dim light and go back to bed when you feel sleepy.',
    ],
    [
      'Can I block apps at night on iPhone?',
      'Yes. Go to Settings, Screen Time and set up Downtime, which iOS 27 calls Screen Time Schedule. Rootit works differently: the apps you pick are locked at any hour, and you open them with minutes you have earned.',
    ],
    [
      'Does winding down earn time in Rootit?',
      'Yes. Each full minute of Wind down earns one minute of app time, with up to 30 minutes in one timer and 45 a day. Rootit trusts you and does not check. Minutes do not expire, so you can keep them for tomorrow.',
    ],
  ],
  sourcesTitle: 'Sources',
  sources: [
    'Frontiers in Psychiatry (2025): screens in bed and sleep',
    'American Academy of Sleep Medicine (2026): doomscrolling at bedtime',
  ],
  disclaimer: 'This article is general information, not medical advice. If you often sleep badly, talk to a doctor.',
  moreTitle: 'Keep reading',
}

const ru: NightArticle = {
  title: 'Не можешь перестать листать ночью? Начни замедляться',
  metaTitle: 'Как перестать сидеть в телефоне перед сном: план',
  description:
    'Глаза слипаются, а палец всё листает? Как перестать сидеть в телефоне перед сном, почему так выходит и вечерний план на 30 минут под твоё время.',
  progress: 'Сколько прочитано',
  readTime: 'мин чтения',
  cost: {
    label: 'Сколько ты листаешь в кровати?',
    unit: 'мин',
    nights: { one: 'ночь', few: 'ночи', many: 'ночей', other: 'ночи' },
    result: 'сна в год, если листать каждый день',
    moon: 'Каждая луна означает одну ночь, 8 часов сна.',
    plan: 'Спланировать вечер',
  },
  intro: [
    'Десять минут первого. Спать хотелось ещё час назад. А на экране незнакомый человек чистит ковёр, и вставать тебе в семь.',
    'Чтобы перестать листать ночью, убери телефон за 30 минут до сна. Поставь его на зарядку вне спальни, запиши дела на завтра и займись чем-нибудь спокойным, пока не придёт время гасить свет.',
  ],
  app: {
    title: 'Чем помогает Rootit',
    steps: [
      'Выбранные приложения заблокированы, и в полночь тоже.',
      'Запусти таймер «Расслабиться» и оставь телефон на зарядке.',
      'Заработанные минуты можно потратить и завтра.',
    ],
    demo: 'Попробовать демо',
  },
  why: {
    title: 'Почему я сижу в телефоне ночью, хотя хочу спать?',
    body: [
      'Потому что это самое лёгкое, что осталось. Встать, почистить зубы, выключить свет: на всё нужно немного сил, а их к ночи уже нет. Ленте хватает одного пальца.',
      'К тому же у неё нет последней страницы, и ничто не говорит, что вечер окончен. [Перестать думскроллить](/blog/how-to-stop-doomscrolling) можно в любое время суток, но закончить вечер можешь только ты.',
    ],
  },
  revenge: {
    title: 'Что такое прокрастинация сна?',
    body: [
      'Прокрастинация сна означает, что ты ложишься позже, чем собираешься, хотя ничто не мешает лечь вовремя.',
      'Есть и вариант с «местью» (revenge bedtime procrastination): не спишь нарочно, чтобы вернуть себе свободное время, которого не было днём. Ты знаешь, что утром об этом пожалеешь, и всё равно листаешь дальше.',
      'Если это про тебя, желание побыть наедине с собой совершенно законное. Попробуй взять это время раньше. Полчаса в девять вечера с тем, что любишь, лучше двух часов в полночь с тем, чего завтра не вспомнишь.',
    ],
  },
  sleep: {
    title: 'Портит ли сон телефон в кровати?',
    lead: 'Одно с другим точно связано. В 2022 году в Норвегии опросили 45 202 студента. На каждый лишний час с экраном в кровати приходилось:',
    stats: [
      ['24 мин', 'сна меньше'],
      ['+59%', 'к шансам на симптомы бессонницы'],
    ],
    after:
      'Опрос не покажет, что здесь причина, а что следствие. Может быть, за телефон берутся те, кому и так не спится. Соцсети это или видео, разницы почти не было. Люди и сами это замечают: в опросе 2025 года 38% взрослых американцев сказали, что хуже спят, если перед сном читают новости в телефоне или планшете.',
  },
  plan: {
    title: 'Вечерний ритуал на 30 минут',
    lead: 'Укажи, когда хочешь погасить свет, и остальное встанет на свои места.',
    label: 'Гашу свет в',
    steps: [
      ['Тёплый душ, если хочется', 'Хватит десяти минут. Смой с себя этот день.'],
      ['Телефон идёт спать', 'Поставь будильник, а потом оставь телефон на зарядке вне спальни.'],
      ['Запиши дела на завтра', 'Пять минут, на бумаге. Пиши конкретно: «написать Ане про счёт».'],
      ['Займись чем-то спокойным', 'Почитай, потянись, разложи бельё. Свет пусть будет приглушённым.'],
      ['Свет погашен', 'Всё остальное подождёт до утра.'],
    ],
    copy: 'Скопировать план',
    copied: 'Скопировано',
    note: 'Это совпадает с советами Американской академии медицины сна 2026 года: выключить экраны за 30–60 минут до сна, оставить телефон в другой комнате и заняться чем-то спокойным. Например, почитать, сделать записи в дневнике или принять тёплый душ.',
  },
  swaps: {
    title: 'Чем заняться перед сном вместо телефона',
    lead: 'Начни с того, что мешает уснуть.',
    items: [
      ['Голова забита', 'Выгрузи всё на бумагу', 'Список на завтра, по строчке на дело. Решать ничего не нужно.'],
      [
        'Не могу расслабиться',
        'Дыши медленнее',
        'Пяти минут достаточно. Вот [простая техника дыхания](/blog/stop-scrolling-start-breathing).',
      ],
      [
        'Мне скучно',
        'Прочитай страницу',
        'Бумажную книгу, которая нравится. Вот [как заменить ленту чтением](/blog/stop-scrolling-start-reading).',
      ],
      ['Хочу времени для себя', 'Возьми его раньше', 'Чай, ванна, любимый альбом целиком. Выдели на это время вечером.'],
      ['Мне одиноко', 'Позвони кому-нибудь пораньше', 'Десять минут с другом после ужина. Лента его не заменит.'],
    ],
  },
  tagline: ['Уложи телефон спать.', 'А потом ложись и ты.'],
  ending: 'Сегодня просто убери зарядку из спальни. Остальное можно начать завтра.',
  demo: {
    title: 'Попробуй: расслабься и заработай время',
    lead: 'В Rootit выбранные приложения заблокированы, пока ты не заработаешь время. Выбери «Расслабиться» или другое занятие из раздела «Отдых» и запусти таймер. В этом демо он идёт быстрее.',
    label: 'Демо Rootit',
    reset: 'Начать заново',
    captions: {
      pick: 'Выбери «Расслабиться» или другое занятие.',
      length: 'Выбери длительность и запусти таймер.',
      timer: 'Отложи телефон. В демо таймер ускорен.',
      done: 'Готово. Нажми «Завершить».',
      today: 'Новый баланс виден на экране «Сегодня». Оставь его на завтра.',
    },
  },
  faqTitle: 'Частые вопросы о телефоне перед сном',
  faq: [
    [
      'Как перестать сидеть в телефоне ночью?',
      'За 30 минут до сна поставь телефон на зарядку вне спальни, а рядом с кроватью приготовь себе другое занятие. Если это слишком, сегодня просто перенеси зарядку и больше ничего не меняй.',
    ],
    [
      'За сколько до сна убирать телефон?',
      'Американская академия медицины сна советует за 30–60 минут. Начни с 30. Если это много, попробуй десять, а через неделю добавь ещё.',
    ],
    [
      'Что делать, если телефон у меня вместо будильника?',
      'Купи недорогой будильник или оставь телефон в коридоре с включённым звуком. Ты его услышишь, а чтобы выключить, придётся встать.',
    ],
    [
      'Что делать, если просыпаюсь в три часа ночи и тянет листать?',
      'Не бери телефон. Если сон не возвращается, встань, займись чем-нибудь тихим при слабом свете и ложись снова, когда захочется спать.',
    ],
    [
      'Можно ли блокировать приложения на ночь на iPhone?',
      'Да. Открой Настройки, Экранное время и настрой режим «В покое». В iOS 27 его заменило расписание Экранного времени. Rootit устроен иначе: выбранные приложения заблокированы в любое время суток, а открываешь их за заработанные минуты.',
    ],
    [
      'Можно ли заработать время в Rootit, пока готовишься ко сну?',
      'Да. Каждая полная минута занятия «Расслабиться» даёт минуту в приложениях: один таймер длится до 30 минут, а за день можно заработать до 45. Rootit доверяет тебе и ничего не проверяет. Минуты не сгорают, их можно оставить на завтра.',
    ],
  ],
  sourcesTitle: 'Источники',
  sources: [
    'Frontiers in Psychiatry (2025): экраны в кровати и сон (на английском)',
    'Американская академия медицины сна (2026): думскроллинг перед сном (на английском)',
  ],
  disclaimer: 'Эта статья даёт общую информацию и не является медицинской рекомендацией. Если ты часто плохо спишь, обратись к врачу.',
  moreTitle: 'Читать дальше',
}

const cs: NightArticle = {
  title: 'Nemůžeš v noci přestat scrollovat? Začni zpomalovat',
  metaTitle: 'Jak přestat scrollovat v posteli: plán na 30 minut',
  description:
    'Oči se zavírají, ale palec jede dál? Jak přestat scrollovat před spaním, proč se to děje a večerní rutina na 30 minut podle toho, kdy chceš spát.',
  progress: 'Kolik máš přečteno',
  readTime: 'min čtení',
  cost: {
    label: 'Jak dlouho scrolluješ v posteli?',
    unit: 'min',
    nights: { one: 'noc', few: 'noci', other: 'nocí' },
    result: 'spánku za rok, když to děláš každý den',
    moon: 'Jeden měsíček je jedna noc, 8 hodin spánku.',
    plan: 'Naplánovat večer',
  },
  intro: [
    'Je deset minut po půlnoci. Spát se ti chtělo už před hodinou. Teď koukáš, jak někdo cizí čistí koberec, a v sedm vstáváš.',
    'Jestli chceš v noci přestat scrollovat, odlož telefon 30 minut před spaním. Dej ho na nabíječku mimo ložnici, napiš si, co tě čeká zítra, a než zhasneš, dělej něco klidného.',
  ],
  app: {
    title: 'S čím pomůže Rootit',
    steps: [
      'Vybrané aplikace zůstanou zamčené i o půlnoci.',
      'Spusť časovač Zklidnění a nech telefon na nabíječce.',
      'Vydělané minuty na tebe zítra počkají.',
    ],
    demo: 'Vyzkoušet ukázku',
  },
  why: {
    title: 'Proč v noci scrolluju, i když se mi chce spát?',
    body: [
      'Protože nic snazšího už nezbývá. Vstát, vyčistit si zuby a zhasnout chce trochu energie a tu už večer nemáš. Feedu stačí jeden palec.',
      'Navíc nemá poslední stránku, takže ti nic neřekne, že večer skončil. [Přestat s doomscrollingem](/blog/how-to-stop-doomscrolling) se dá kdykoli během dne, ale noc potřebuje konec, který určíš ty.',
    ],
  },
  revenge: {
    title: 'Co je revenge bedtime procrastination?',
    body: [
      'Revenge bedtime procrastination, česky třeba odkládání spánku z pomsty, znamená, že ponocuješ schválně. Bereš si zpátky volný čas, který ti den nedal. Víš, že toho ráno budeš litovat, a stejně scrolluješ dál.',
      'Jednodušeji se tomu říká odkládání spánku: nejdeš spát, kdy máš v plánu, i když ti v tom nic nebrání.',
      'Jestli se v tom poznáváš, je v pořádku chtít chvíli pro sebe. Zkus si ji vzít dřív. Půlhodina v devět s něčím, co tě baví, je lepší než dvě hodiny o půlnoci s něčím, co si zítra nevybavíš.',
    ],
  },
  sleep: {
    title: 'Kazí scrollování v posteli spánek?',
    lead: 'Jedno s druhým souvisí. V průzkumu mezi 45 202 studenty v Norsku z roku 2022 připadalo na každou další hodinu s obrazovkou v posteli:',
    stats: [
      ['24 min', 'míň spánku'],
      ['o 59 %', 'vyšší šance na příznaky nespavosti'],
    ],
    after:
      'Průzkum neukáže, co je příčina a co následek. Možná po telefonu sahají ti, kdo nemůžou usnout. Skoro nezáleželo na tom, jestli šlo o sociální sítě, nebo o video. Lidé si toho všímají i sami: v průzkumu z roku 2025 řeklo 38 % dospělých Američanů, že hůř spí, když si před spaním čtou zprávy na telefonu nebo tabletu.',
  },
  plan: {
    title: 'Večerní rutina na 30 minut',
    lead: 'Nastav, kdy chceš zhasnout, a zbytek se dopočítá.',
    label: 'Zhasínám v',
    steps: [
      ['Teplá sprcha, jestli máš chuť', 'Stačí deset minut. Ať z tebe spadne celý den.'],
      ['Telefon jde spát', 'Nastav budík a pak ho dej na nabíječku mimo ložnici.'],
      ['Napiš si plán na zítra', 'Pět minut, na papír. Piš konkrétně: „napsat Aně kvůli faktuře“.'],
      ['Dělej něco klidného', 'Čti, protáhni se, slož prádlo. A ztlum světla.'],
      ['Zhasnuto', 'Všechno ostatní počká do rána.'],
    ],
    copy: 'Zkopírovat plán',
    copied: 'Zkopírováno',
    note: 'Sedí to s tím, co v roce 2026 radí Americká akademie spánkové medicíny: vypnout obrazovky 30 až 60 minut před spaním, nechat telefon v jiné místnosti a dělat něco klidného, třeba číst, psát si deník nebo si dát teplou sprchu.',
  },
  swaps: {
    title: 'Co dělat před spaním místo scrollování',
    lead: 'Začni tím, co ti nedá spát.',
    items: [
      ['Mám plnou hlavu', 'Vypiš to na papír', 'Seznam na zítra, každá věc na jeden řádek. Nic nemusíš řešit.'],
      [
        'Nemůžu se uvolnit',
        'Zpomal dech',
        'Pět minut bohatě stačí. Tady je [jednoduchá dechová technika](/blog/stop-scrolling-start-breathing).',
      ],
      [
        'Nudím se',
        'Přečti jednu stránku',
        'Papírovou knížku, která tě baví. Podívej se, [jak vyměnit scrollování za čtení](/blog/stop-scrolling-start-reading).',
      ],
      ['Chci čas pro sebe', 'Vezmi si ho dřív', 'Čaj, vana, celé album od začátku do konce. Vyhraď si na to večer čas.'],
      ['Cítím se osaměle', 'Zavolej někomu dřív', 'Deset minut s kamarádem po večeři. Feed ho nenahradí.'],
    ],
  },
  tagline: ['Pošli telefon spát.', 'A pak běž taky.'],
  ending: 'Dnes večer jen přesuň nabíječku z ložnice. Zbytek počká na zítřek.',
  demo: {
    title: 'Vyzkoušej: zklidni se a vydělej si čas',
    lead: 'V Rootitu zůstanou vybrané aplikace zamčené, dokud si nevyděláš čas. Vyber Zklidnění nebo jinou aktivitu z kategorie Odpočinek a spusť časovač. V této ukázce běží rychleji.',
    label: 'Ukázka Rootitu',
    reset: 'Začít znovu',
    captions: {
      pick: 'Vyber Zklidnění nebo jinou aktivitu.',
      length: 'Zvol délku a spusť časovač.',
      timer: 'Odlož telefon. V ukázce je časovač zrychlený.',
      done: 'Hotovo. Klepni na Dokončit.',
      today: 'Nový zůstatek najdeš na obrazovce Dnes. Nech si ho na zítra.',
    },
  },
  faqTitle: 'Časté otázky o scrollování před spaním',
  faq: [
    [
      'Jak přestat scrollovat v noci?',
      'Dej telefon 30 minut před spaním na nabíječku mimo ložnici a k posteli si připrav něco jiného. Jestli je to moc, dnes jen přesuň nabíječku a nic dalšího neměň.',
    ],
    [
      'Jak dlouho před spaním odložit telefon?',
      'Americká akademie spánkové medicíny radí 30 až 60 minut. Začni s 30. Jestli je to moc, zkus deset a za týden přidej.',
    ],
    [
      'Co když telefon používám jako budík?',
      'Kup si levný budík, nebo nech telefon na chodbě se zapnutým zvukem. Uslyšíš ho a budeš muset vstát, aby zmlkl.',
    ],
    [
      'Co když se ve tři ráno vzbudím a mám chuť scrollovat?',
      'Nech telefon tam, kde je. Když nemůžeš znovu usnout, vstaň, dělej něco tichého při slabém světle a lehni si, až se ti zase bude chtít spát.',
    ],
    [
      'Jde na iPhonu blokovat aplikace na noc?',
      'Ano. Otevři Nastavení, Čas u obrazovky a nastav Klidový čas. V iOS 27 ho nahradil rozvrh Času u obrazovky. Rootit funguje jinak: vybrané aplikace jsou zamčené ve dne i v noci a otevřeš je za vydělané minuty.',
    ],
    [
      'Vydělám si v Rootitu čas i zklidněním před spaním?',
      'Ano. Každá celá minuta aktivity Zklidnění vydělá minutu v aplikacích: jeden časovač může mít až 30 minut a za den si jich vyděláš nejvýš 45. Rootit ti věří a nic nekontroluje. Minuty nepropadají, takže si je můžeš nechat na zítra.',
    ],
  ],
  sourcesTitle: 'Zdroje',
  sources: [
    'Frontiers in Psychiatry (2025): obrazovky v posteli a spánek (anglicky)',
    'Americká akademie spánkové medicíny (2026): doomscrolling před spaním (anglicky)',
  ],
  disclaimer: 'Tento článek nabízí obecné informace, nejde o lékařské doporučení. Jestli často špatně spíš, poraď se s lékařem.',
  moreTitle: 'Čti dál',
}

export const NIGHT: Record<Locale, NightArticle> = { en, ru, cs }
