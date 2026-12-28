import type { Locale } from '#/paraglide/runtime'

// The page "earn screen time" in every language. English is the source.
// It names no other apps.
// Rootit's facts must match the home page, the FAQ and public/llms.txt.

export type EarnPage = {
  title: string
  metaTitle: string
  description: string
  answer: string
  heroAlt: string
  what: { title: string; body: string[] }
  how: { title: string; lead: string; steps: [string, string][] }
  day: { title: string; lead: string; unit: string; total: string; note: string }
  limits: { title: string; body: string[] }
  tagline: [string, string]
  fit: { title: string; yesTitle: string; yes: string[]; noTitle: string; no: string[] }
  guides: { title: string; lead: string; links: [string, string, string, string] }
  faqTitle: string
  faq: [string, string][]
}

const en: EarnPage = {
  title: 'Earn screen time on your iPhone',
  metaTitle: 'Earn screen time on iPhone: how it works',
  description:
    'How to earn screen time on iPhone: lock distracting apps, then unlock them by reading, walking or working out. A simple way to start.',
  answer:
    'To earn screen time means your chosen apps stay locked until you have done something first, such as reading, walking or a workout. The minutes you earn are the minutes you can spend.',
  heroAlt:
    'Rootit on two iPhones: the Today screen with a growing plant and 1 h 35 min to spend, and tomorrow’s plan with five activities.',
  what: {
    title: 'What does earning screen time mean?',
    body: [
      'A normal limit counts down: you start with time and lose it. Earning works the other way round. You start with the apps closed and add time by doing something for yourself.',
      'The phone stays useful. Calls, maps and everything you did not choose to lock work as before.',
    ],
  },
  how: {
    title: 'How to earn screen time on iPhone',
    lead: 'iPhone has no earning mode of its own, so you need an app that uses Apple’s Screen Time, such as Rootit. Setting it up takes three steps.',
    steps: [
      ['Choose the apps that take your time', 'Start with two or three, not all of them.'],
      ['Decide how you want to earn', 'Pick something you would really do on a normal Tuesday.'],
      ['Start with the apps locked', 'Do the activity, then spend the minutes.'],
    ],
  },
  day: {
    title: 'How much can you earn in a day?',
    lead: 'In Rootit a minute of activity is a minute of app time. Tap what you might do today.',
    unit: 'min',
    total: 'Your apps would get',
    note: 'An example. You choose the length in the app, up to each activity’s daily limit.',
  },
  limits: {
    title: 'Is this different from Screen Time limits?',
    body: [
      'Yes. Apple’s App Limits (or Time Allowances on some iPhones with iOS 27) stop you after you have already been scrolling. You can set a Screen Time passcode so the limit is harder to skip, which works best when someone else keeps the code.',
      'Earning moves the effort to the start: you do the thing first, then open the app.',
    ],
  },
  tagline: ['First the thing you care about.', 'Then the feed.'],
  fit: {
    title: 'Where Rootit fits',
    yesTitle: 'Rootit suits you if',
    yes: [
      'You want reading, study or a hobby to count, not only exercise.',
      'You are happy to be trusted with a timer.',
      'You like seeing a plant grow as your minutes add up.',
    ],
    noTitle: 'Rootit may not suit you if',
    no: [
      'You want the app to check that you did it.',
      'You use Android or an iPhone older than iOS 18.',
      'You do not want a subscription.',
    ],
  },
  guides: {
    title: 'Ideas for earning your minutes',
    lead: 'Each guide has a small way to start.',
    links: ['Read instead of scrolling', 'Walk or work out', 'Take a breath', 'Focus on one thing'],
  },
  faqTitle: 'Questions about earning screen time',
  faq: [
    [
      'Is there an app that makes you earn screen time?',
      'Yes. Rootit keeps the apps you choose locked until you earn minutes with a timed activity, such as reading or walking.',
    ],
    [
      'Can I earn screen time without an app?',
      'You can make it a rule for yourself, for example ten minutes of reading before any feed. Your iPhone can help: set App Limits (or Time Allowances on some iPhones with iOS 27) in Settings, Screen Time, and ask someone you trust to choose the Screen Time passcode.',
    ],
    [
      'Can I earn screen time by reading or studying?',
      'Yes, with an app that runs a timer. In Rootit each full minute of reading or study earns one minute in your locked apps, up to each activity’s daily limit.',
    ],
    [
      'Can you cheat Rootit?',
      'Yes, if you want to. A timer cannot see you, so Rootit relies on your honesty. The minutes are only as real as what you did.',
    ],
    ['What happens when the earned minutes run out?', 'In Rootit the apps you chose lock again, and you can earn more whenever you like.'],
    [
      'Is Rootit free?',
      'Rootit needs a subscription, monthly or yearly, with a 3 day free trial if your Apple Account is eligible. The app shows the price in your currency before you subscribe.',
    ],
  ],
}

const ru: EarnPage = {
  title: 'Зарабатывай экранное время на iPhone',
  metaTitle: 'Как зарабатывать экранное время на iPhone',
  description:
    'Как зарабатывать экранное время на iPhone: закрой отвлекающие приложения и открывай их чтением, прогулкой или тренировкой. Простой способ начать.',
  answer:
    'Зарабатывать экранное время значит, что выбранные приложения закрыты, пока ты сначала чего-то не сделаешь: например, почитаешь, погуляешь или потренируешься. Сколько минут заработано, столько и можно потратить.',
  heroAlt: 'Rootit на двух iPhone: экран «Сегодня» с растущим растением и 1 ч 35 мин в запасе и план на завтра из пяти занятий.',
  what: {
    title: 'Что значит зарабатывать экранное время?',
    body: [
      'Обычный лимит отсчитывает назад: время есть сразу, и оно тает. Здесь всё наоборот. Приложения сначала закрыты, а время добавляется, когда ты делаешь что-то для себя.',
      'Телефон остаётся полезным. Звонки, карты и всё, что не выбрано для блокировки, работают как раньше.',
    ],
  },
  how: {
    title: 'Как зарабатывать экранное время на iPhone',
    lead: 'У самого iPhone такого режима нет, поэтому нужно приложение, которое работает через Экранное время от Apple, например Rootit. Настройка состоит из трёх шагов.',
    steps: [
      ['Выбери приложения, которые забирают время', 'Начни с двух или трёх, а не со всех сразу.'],
      ['Реши, чем будешь зарабатывать', 'Возьми то, что получится делать и в обычный вторник.'],
      ['Начни с закрытыми приложениями', 'Сначала занятие, потом минуты.'],
    ],
  },
  day: {
    title: 'Сколько можно заработать за день?',
    lead: 'В Rootit минута занятия даёт минуту в приложениях. Отметь, что можешь сделать сегодня.',
    unit: 'мин',
    total: 'Приложениям достанется',
    note: 'Это пример. Длительность ты выбираешь в приложении, в пределах дневного лимита занятия.',
  },
  limits: {
    title: 'Чем это отличается от лимитов Экранного времени?',
    body: [
      'Лимиты приложений от Apple (или «Лимиты времени» на некоторых iPhone с iOS 27) останавливают тебя, когда ты уже листаешь. Можно задать код-пароль Экранного времени, чтобы лимит было сложнее обойти. Надёжнее всего, если код хранит другой человек.',
      'Когда время нужно заработать, усилие переносится в начало: сначала дело, потом приложение.',
    ],
  },
  tagline: ['Сначала то, что тебе дорого.', 'Потом лента.'],
  fit: {
    title: 'Где тут Rootit',
    yesTitle: 'Rootit подойдёт, если',
    yes: [
      'Хочется, чтобы считались чтение, учёба и хобби, а не только спорт.',
      'Таймера на доверии тебе достаточно.',
      'Приятно видеть, как растёт растение, пока копятся минуты.',
    ],
    noTitle: 'Rootit может не подойти, если',
    no: [
      'Нужно, чтобы приложение проверяло, сделано ли дело.',
      'У тебя Android или iPhone со старой версией, до iOS 18.',
      'Не хочется подписки.',
    ],
  },
  guides: {
    title: 'Чем заработать минуты',
    lead: 'В каждой статье есть простой способ начать.',
    links: ['Читать вместо ленты', 'Гулять или тренироваться', 'Сделать вдох', 'Сосредоточиться на одном'],
  },
  faqTitle: 'Вопросы о том, как зарабатывать экранное время',
  faq: [
    [
      'Есть ли приложение, в котором экранное время нужно заработать?',
      'Да. Rootit держит выбранные приложения закрытыми, пока ты не заработаешь минуты занятием по таймеру, например чтением или прогулкой.',
    ],
    [
      'Можно ли зарабатывать экранное время без приложения?',
      'Можно ввести правило для себя: например, десять минут чтения перед любой лентой. Поможет сам iPhone: задай лимиты приложений (или «Лимиты времени» на некоторых iPhone с iOS 27) в разделе «Настройки» → «Экранное время», а код-пароль Экранного времени пусть придумает человек, которому ты доверяешь.',
    ],
    [
      'Можно ли заработать время чтением или учёбой?',
      'Да, в приложении с таймером. В Rootit каждая полная минута чтения или учёбы даёт минуту в заблокированных приложениях, в пределах дневного лимита занятия.',
    ],
    [
      'Можно ли обмануть Rootit?',
      'Можно, если захочется. Таймер тебя не видит, поэтому Rootit полагается на твою честность. Минуты настоящие настолько, насколько настоящим было занятие.',
    ],
    ['Что будет, когда минуты закончатся?', 'В Rootit выбранные приложения снова заблокируются, а заработать ещё можно в любой момент.'],
    [
      'Rootit бесплатный?',
      'Нужна подписка, месячная или годовая, с пробным периодом 3 дня, если твой Apple Account под него подходит. Цену в твоей валюте приложение покажет до подписки.',
    ],
  ],
}

const cs: EarnPage = {
  title: 'Vydělej si čas u\u00a0obrazovky na iPhonu',
  metaTitle: 'Jak si vydělat čas u\u00a0obrazovky na iPhonu',
  description:
    'Jak si na iPhonu vydělat čas u\u00a0obrazovky: zamkni rušivé aplikace a odemykej je čtením, chůzí nebo cvičením. Jednoduchý způsob, jak začít.',
  answer:
    'Vydělat si čas u\u00a0obrazovky znamená, že vybrané aplikace zůstanou zamčené, dokud napřed něco neuděláš: třeba si čteš, jdeš na procházku nebo cvičíš. Kolik minut vyděláš, tolik můžeš utratit.',
  heroAlt: 'Rootit na dvou iPhonech: obrazovka Dnes s rostoucí rostlinkou a 1 h 35 min k utracení a plán na zítřek s pěti aktivitami.',
  what: {
    title: 'Co znamená vydělat si čas u\u00a0obrazovky?',
    body: [
      'Běžný limit odpočítává: čas máš hned a ubývá. Tady je to obráceně. Aplikace jsou na začátku zavřené a čas přibývá, když uděláš něco pro sebe.',
      'Telefon zůstává užitečný. Hovory, mapy a všechno, co nezamkneš, funguje jako dřív.',
    ],
  },
  how: {
    title: 'Jak si na iPhonu vydělat čas u\u00a0obrazovky',
    lead: 'Samotný iPhone takový režim nemá, takže potřebuješ aplikaci, která používá Čas u obrazovky od Applu, třeba Rootit. Nastavení má tři kroky.',
    steps: [
      ['Vyber aplikace, které ti berou čas', 'Začni dvěma nebo třemi, ne všemi.'],
      ['Rozhodni se, čím budeš vydělávat', 'Vyber něco, co zvládneš i v obyčejné úterý.'],
      ['Začni se zamčenými aplikacemi', 'Nejdřív činnost, potom minuty.'],
    ],
  },
  day: {
    title: 'Kolik si můžeš za den vydělat?',
    lead: 'V Rootitu je minuta činnosti minutou v aplikacích. Klepni na to, co dnes můžeš stihnout.',
    unit: 'min',
    total: 'Na aplikace ti vyjde',
    note: 'Jde o příklad. Délku si vybíráš v aplikaci, do denního limitu dané činnosti.',
  },
  limits: {
    title: 'Čím se to liší od limitů Času u obrazovky?',
    body: [
      'Limity pro aplikace od Applu (nebo Vymezený čas na některých iPhonech s iOS 27) tě zastaví, až když už scrolluješ. Můžeš nastavit přístupový kód Času u obrazovky, aby šel limit hůř obejít. Nejlíp to funguje, když kód zná jen někdo jiný.',
      'Když si čas vyděláváš, námaha se přesune na začátek: nejdřív věc, potom aplikace.',
    ],
  },
  tagline: ['Nejdřív to, na čem ti záleží.', 'Potom feed.'],
  fit: {
    title: 'Kam patří Rootit',
    yesTitle: 'Rootit ti sedne, když',
    yes: [
      'Chceš, aby se počítalo čtení, učení i koníčky, ne jen sport.',
      'Stačí ti časovač, který ti věří.',
      'Baví tě sledovat, jak s minutami roste rostlinka.',
    ],
    noTitle: 'Rootit ti nemusí sednout, když',
    no: [
      'Chceš, aby aplikace kontrolovala, že to opravdu proběhlo.',
      'Máš Android nebo iPhone se starším systémem než iOS 18.',
      'Nechceš předplatné.',
    ],
  },
  guides: {
    title: 'Čím si vydělat minuty',
    lead: 'V každém článku najdeš malý způsob, jak začít.',
    links: ['Číst místo scrollování', 'Projít se nebo cvičit', 'Nadechnout se', 'Soustředit se na jednu věc'],
  },
  faqTitle: 'Otázky o vydělávání času u obrazovky',
  faq: [
    [
      'Existuje aplikace, ve které si čas u\u00a0obrazovky musíš vydělat?',
      'Ano. Rootit nechává vybrané aplikace zamčené, dokud si nevyděláš minuty činností s časovačem, třeba čtením nebo chůzí.',
    ],
    [
      'Jde si čas vydělávat i bez aplikace?',
      'Můžeš si dát pravidlo, třeba deset minut čtení před jakýmkoli feedem. Pomůže ti samotný iPhone: v Nastavení v sekci Čas u obrazovky nastav Limity pro aplikace (nebo Vymezený čas na některých iPhonech s iOS 27) a přístupový kód k Času u obrazovky ať vymyslí někdo, komu věříš.',
    ],
    [
      'Můžu si čas vydělat čtením nebo učením?',
      'Ano, v aplikaci s časovačem. V Rootitu každá celá minuta čtení nebo učení vydělá minutu v zamčených aplikacích, do denního limitu dané činnosti.',
    ],
    [
      'Dá se Rootit ošidit?',
      'Dá, když budeš chtít. Časovač tě nevidí, takže Rootit spoléhá na tvou poctivost. Minuty mají takovou cenu, jakou měla samotná činnost.',
    ],
    ['Co se stane, až vydělané minuty dojdou?', 'V Rootitu se vybrané aplikace zase zamknou a další minuty si můžeš vydělat, kdy chceš.'],
    [
      'Je Rootit zdarma?',
      'Potřebuje předplatné, měsíční nebo roční, s třídenní zkušební verzí, pokud na ni tvůj Apple Account má nárok. Cenu ve své měně uvidíš ještě před předplacením.',
    ],
  ],
}

export const EARN: Record<Locale, EarnPage> = { en, ru, cs }
