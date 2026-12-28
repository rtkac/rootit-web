import type { Locale } from '#/paraglide/runtime'
import type { Scene } from './app-clip'

// The article "how to stop doomscrolling" in every language of the site. English is the source.
export type Article = {
  /** The title on the page, on Google and in every list of articles. */
  title: string
  description: string
  readTime: string
  progress: string
  intro: string[]
  what: { title: string; body: string[] }
  why: { title: string; body: string[] }
  how: { title: string; lead: string; tips: string[]; after: string }
  living: { title: string; lead: string; readGuide: string }
  /** Cards in order: moving, focusing, breathing, reading, winding down, calling, making. */
  ideas: [string, string][]
  earn: { title: string; body: string[] }
  clip: { captions: Record<Scene, string>; play: string; pause: string }
  week: { title: string; body: string[] }
  faqTitle: string
  faq: [string, string][]
  sourcesTitle: string
  sources: [string, string, string]
}

const en: Article = {
  title: 'How to stop doomscrolling and start living',
  description:
    'How to stop doomscrolling: five small changes to try tonight, why feeds are so hard to put down, and seven things to do with the time you get back.',
  readTime: '5 min read',
  progress: 'Reading progress',
  intro: [
    'You picked up your phone to check one thing. Now it is much later, your neck hurts and you could not say what you just watched.',
    'Most of us know that evening. This guide has a few ways to stop doomscrolling, and some ideas for what to do with the time you get back. Take the ones that fit your life and skip the rest.',
  ],
  what: {
    title: 'What is doomscrolling?',
    body: [
      'Cleveland Clinic describes doomscrolling as the habit of endlessly scrolling through upsetting or negative content, even when it makes you feel worse. We use the word more loosely here, for any scrolling you cannot seem to end.',
    ],
  },
  why: {
    title: 'Why it is so hard to stop',
    body: [
      'A feed never ends. In a book you finish a chapter, a show rolls its credits, and you get a moment where you can stop. In a feed, one flick of your thumb brings up the next post.',
      'And your phone is always on you. When you are bored, worn out or putting something off, you open it without even thinking. Wanting to scroll less is often not enough. Rootit locks the apps where your time disappears, so you do not have to rely on willpower alone.',
    ],
  },
  how: {
    title: 'How to stop doomscrolling',
    lead: 'Try one of these tonight. One is plenty to start with.',
    tips: [
      'Charge your phone in another room. Cleveland Clinic gives the same advice: out of reach, you cannot grab it without thinking.',
      'Move the apps you lose time in off your home screen, or log out of them.',
      'Turn your screen gray. On iPhone, go to Settings, Accessibility, Display & Text Size, Color Filters and choose Grayscale. In a study of 84 people, daily screen time was 20 minutes lower during a gray week. They still unlocked their phones just as often.',
      'Set a daily limit under Settings, Screen Time, App Limits (or Time Allowances on some iPhones with iOS 27).',
      'Decide what you will do instead before you feel like scrolling.',
    ],
    after:
      'The last one matters most to us. If you only take the phone away, you are left on the sofa with nothing to do, and the phone is still right there.',
  },
  living: {
    title: 'Start living: what to do instead of scrolling',
    lead: 'Pick something that sounds good today. You can choose another one tomorrow.',
    readGuide: 'Read the guide',
  },
  ideas: [
    [
      'Start moving',
      'A walk is the easiest one to begin with. All you need is a pair of shoes. Leave the phone in your pocket and see how far ten minutes takes you.',
    ],
    [
      'Start focusing',
      'Pick one task and give it 20 minutes with the phone in another room. When your hand goes looking for it, notice that and carry on.',
    ],
    [
      'Start breathing',
      'Sit down, close your eyes and follow your breath for three minutes. Your mind will wander. Bring it back and keep going.',
    ],
    [
      'Start reading',
      'Keep a book where you usually scroll. Two pages count. Choose something you want to read, even if it would never impress anyone.',
    ],
    [
      'Start winding down',
      'Give the last half hour of the day to something without a screen. Wash up, stretch, or set out what you need for tomorrow.',
    ],
    [
      'Start calling',
      'You have probably watched a friend’s holiday without speaking to them in months. Call them. If that feels like a lot, send a voice message.',
    ],
    [
      'Start making',
      'Cook something new, draw badly, pick up the guitar. A hobby gives your hands a job, and you have something to show for the evening.',
    ],
  ],
  earn: {
    title: 'Earn your screen time',
    body: [
      'We built Rootit around that last tip. You choose the apps that pull you in, and they stay locked until you earn some time. Go for a 10 minute walk with the timer running and you get 10 minutes to spend on them.',
      'You still get your feed. You just do something for yourself first, and your plant grows while you do. Here is [how earning screen time works](/earn-screen-time).',
    ],
  },
  clip: {
    captions: {
      today: 'You have 30 minutes. Tap Earn time.',
      earn: 'Pick something to do, like a walk.',
      length: 'Tap 10 minutes and start the timer.',
      timer: 'Put the phone down. The timer is sped up here.',
      done: 'Done. 10 minutes are added.',
      after: 'Back on Today, you have 40 minutes.',
    },
    play: 'Play the animation',
    pause: 'Pause the animation',
  },
  week: {
    title: 'A first week you can manage',
    body: [
      'Keep it small. For the first few days, only move your charger out of the bedroom. Then add one activity at the time of day you scroll most. At the end of the week, keep whatever you liked and drop whatever felt like homework. If evenings are the hard part, here is [how to stop scrolling at night](/blog/how-to-stop-scrolling-at-night).',
      'You will still scroll sometimes. That is fine, and you can start again the same evening.',
    ],
  },
  faqTitle: 'Questions people ask',
  faq: [
    [
      'How do I stop doomscrolling at night?',
      'Charge your phone outside the bedroom. If you use it as an alarm, a cheap alarm clock solves that; the Mental Health Foundation suggests the same swap. Put a book or anything else you like where the phone used to be.',
    ],
    [
      'Do I have to delete social media?',
      'No. You can keep your accounts and decide when you open them. Logging out, moving apps off your home screen or locking them for part of the day all leave you in control.',
    ],
    [
      'What can I do instead of scrolling?',
      'Start with something small that is already within reach. Walk around the block, read a few pages, stretch, or message a friend to ask when they are free.',
    ],
    [
      'How long does it take to stop?',
      'There is no fixed number of days. It depends on you, your phone and what is going on in your life. A bad evening does not undo the good ones.',
    ],
    [
      'How does Rootit work?',
      'You choose the apps to lock. You run a timer while you do an activity, and each full minute earns one minute of app time. You spend those minutes when you want to open a locked app.',
    ],
    ['Does Rootit check that I did the activity?', 'No. The timer relies on your honesty.'],
    [
      'What do I need to use Rootit?',
      'An iPhone with iOS 18 or later, Screen Time permission and a subscription. The price and any free trial are shown before you confirm.',
    ],
  ],
  sourcesTitle: 'Sources',
  sources: [
    'Cleveland Clinic: what doomscrolling is and how to stop',
    'Mental Health Foundation: tips for healthier news consumption',
    'University of Amsterdam: a grayscale smartphone study (2024)',
  ],
}

const ru: Article = {
  title: 'Как перестать думскроллить и начать жить',
  description:
    'Как перестать думскроллить: пять простых шагов на сегодняшний вечер, почему от ленты так трудно оторваться и семь занятий для свободного времени.',
  readTime: '5 мин чтения',
  progress: 'Сколько прочитано',
  intro: [
    'Телефон в руках ради одного дела. И вот уже совсем поздно, шея ноет, а что было в ленте, не вспомнить.',
    'Такой вечер знаком почти всем. Здесь несколько способов перестать думскроллить и идеи, чем занять освободившееся время. Бери то, что подходит твоей жизни, остальное пропускай.',
  ],
  what: {
    title: 'Что такое думскроллинг?',
    body: [
      'Кливлендская клиника описывает думскроллинг как привычку без конца листать тревожный или негативный контент, даже если от него становится хуже. Здесь мы понимаем слово шире: это любое листание, которое никак не получается закончить.',
    ],
  },
  why: {
    title: 'Почему так трудно остановиться',
    body: [
      'Лента никогда не кончается. В книге дочитываешь главу, в сериале идут титры, и появляется момент, когда можно остановиться. А в ленте стоит двинуть пальцем, и вот уже следующий пост.',
      'И телефон всегда при тебе. Когда скучно, нет сил или хочется что-то отложить, открываешь его, даже не задумываясь. Одного желания листать меньше часто не хватает. Rootit блокирует приложения, в которых у тебя пропадает время, и тебе не нужно держаться на одной силе воли.',
    ],
  },
  how: {
    title: 'Как перестать думскроллить',
    lead: 'Попробуй что-то из этого уже сегодня вечером. Для начала хватит одного пункта.',
    tips: [
      'Заряжай телефон в другой комнате. То же советует Кливлендская клиника: если до телефона не дотянуться, не схватишь его машинально.',
      'Убери приложения, в которых пропадает время, с главного экрана или выйди из аккаунтов.',
      'Сделай экран серым. На iPhone: Настройки, Универсальный доступ, Дисплей и размер текста, Светофильтры, затем «Оттенки серого». В исследовании с 84 участниками за неделю с серым экраном экранное время снизилось на 20 минут в день. Но брали телефон они так же часто.',
      'Поставь дневной лимит: Настройки, Экранное время, Лимиты приложений (или «Лимиты времени» на некоторых iPhone с iOS 27).',
      'Реши, чем займёшься вместо ленты, ещё до того, как потянет листать.',
    ],
    after: 'Последний пункт для нас самый важный. Если просто убрать телефон, ты остаёшься на диване без дела, а телефон всё ещё рядом.',
  },
  living: {
    title: 'Пора жить: чем заняться вместо ленты',
    lead: 'Выбери то, что нравится сегодня. Завтра можно выбрать другое.',
    readGuide: 'Читать статью',
  },
  ideas: [
    [
      'Начни двигаться',
      'Проще всего начать с прогулки. Нужна только удобная обувь. Оставь телефон в кармане и посмотри, как далеко можно уйти за десять минут.',
    ],
    [
      'Начни фокусироваться',
      'Возьми одно дело и удели ему 20 минут, пока телефон лежит в другой комнате. Когда рука потянется за ним, просто заметь это и продолжай.',
    ],
    ['Начни дышать', 'Сядь, закрой глаза и три минуты следи за дыханием. Мысли будут убегать. Возвращай их и продолжай.'],
    [
      'Начни читать',
      'Держи книгу там, где обычно листаешь. Две страницы тоже считаются. Выбирай то, что хочется читать, даже если этим никого не удивить.',
    ],
    ['Начни замедляться', 'Отдай последние полчаса дня чему-нибудь без экрана. Помой посуду, потянись или приготовь всё нужное на завтра.'],
    [
      'Начни звонить',
      'Наверняка есть друг, чей отпуск ты видишь в ленте, а не разговаривали вы уже несколько месяцев. Позвони. Если это слишком, отправь голосовое.',
    ],
    ['Начни создавать', 'Приготовь что-то новое, нарисуй криво, возьми гитару. Хобби занимает руки, и после вечера что-то остаётся.'],
  ],
  earn: {
    title: 'Заработай своё экранное время',
    body: [
      'Rootit вырос из этого последнего совета. Ты выбираешь приложения, которые затягивают, и они заблокированы, пока ты не заработаешь время. Погуляй 10 минут с включённым таймером и получи 10 минут на эти приложения.',
      'Лента никуда не денется. Просто сначала ты делаешь что-то для себя, а твоё растение тем временем растёт. Вот [как зарабатывать экранное время](/earn-screen-time).',
    ],
  },
  clip: {
    captions: {
      today: 'У тебя 30 минут. Нажми «Заработать время».',
      earn: 'Выбери занятие, например прогулку.',
      length: 'Выбери 10 минут и запусти таймер.',
      timer: 'Отложи телефон. Здесь таймер ускорен.',
      done: 'Готово. Добавлено 10 минут.',
      after: 'Снова «Сегодня», и у тебя 40 минут.',
    },
    play: 'Запустить анимацию',
    pause: 'Остановить анимацию',
  },
  week: {
    title: 'Первая неделя без подвигов',
    body: [
      'Начни с малого. Первые несколько дней просто заряжай телефон не в спальне. Потом добавь одно занятие на то время дня, когда листаешь больше всего. В конце недели оставь то, что понравилось, и брось то, что похоже на домашку. Если труднее всего вечером, вот [как перестать сидеть в телефоне перед сном](/blog/how-to-stop-scrolling-at-night).',
      'Иногда ты всё равно будешь листать. Это нормально, и начать заново можно в тот же вечер.',
    ],
  },
  faqTitle: 'Частые вопросы',
  faq: [
    [
      'Как перестать думскроллить по ночам?',
      'Заряжай телефон вне спальни. Если он у тебя вместо будильника, выручит недорогой будильник: такую замену советует и британский фонд Mental Health Foundation. А туда, где лежал телефон, положи книгу или что-то другое приятное.',
    ],
    [
      'Нужно ли удалять соцсети?',
      'Нет. Можно оставить аккаунты и самому решать, когда их открывать. Выйти из аккаунта, убрать приложения с главного экрана или блокировать их на часть дня: в любом случае управляешь ты.',
    ],
    [
      'Чем заняться вместо ленты?',
      'Начни с чего-то небольшого, что уже под рукой. Обойди квартал, прочитай несколько страниц, потянись или спроси у друга, когда он свободен.',
    ],
    [
      'Сколько времени нужно, чтобы бросить?',
      'Точного числа дней нет. Всё зависит от тебя, твоего телефона и того, что происходит в жизни. Один неудачный вечер не отменяет удачные.',
    ],
    [
      'Как работает Rootit?',
      'Ты выбираешь приложения для блокировки. Пока занимаешься делом, идёт таймер, и каждая полная минута даёт минуту в приложениях. Эти минуты тратятся, когда хочется открыть заблокированное приложение.',
    ],
    ['Проверяет ли Rootit, что дело сделано?', 'Нет. Таймер полагается на твою честность.'],
    [
      'Что нужно для Rootit?',
      'iPhone с iOS 18 или новее, разрешение на «Экранное время» и подписка. Цена и бесплатный пробный период, если он есть, видны до подтверждения.',
    ],
  ],
  sourcesTitle: 'Источники',
  sources: [
    'Кливлендская клиника: что такое думскроллинг и как перестать (на английском)',
    'Mental Health Foundation: как читать новости без вреда для себя (на английском)',
    'Амстердамский университет: исследование о сером экране, 2024 (на английском)',
  ],
}

const cs: Article = {
  title: 'Jak přestat s doomscrollingem a začít žít',
  description:
    'Jak přestat s doomscrollingem: pět malých změn na dnešní večer, proč je tak těžké feed odložit a sedm nápadů, co dělat s časem, který tím získáš.',
  readTime: '5 min čtení',
  progress: 'Kolik je přečteno',
  intro: [
    'Telefon v ruce jen kvůli jedné věci. A najednou je mnohem později, bolí tě za krkem a nevíš, na co se vlastně díváš.',
    'Takový večer zná skoro každý. Tady je pár způsobů, jak přestat s doomscrollingem, a nápady, co s časem, který tím získáš. Vezmi si, co se hodí do tvého života, a zbytek přeskoč.',
  ],
  what: {
    title: 'Co je doomscrolling?',
    body: [
      'Cleveland Clinic popisuje doomscrolling jako zvyk donekonečna projíždět znepokojivý nebo negativní obsah, i když se po něm cítíš hůř. My tu to slovo bereme volněji: jako každé scrollování, které nejde ukončit.',
    ],
  },
  why: {
    title: 'Proč je tak těžké přestat',
    body: [
      'Feed nikdy nekončí. V knize dočteš kapitolu, u seriálu naskočí titulky a máš chvíli, kdy se dá přestat. Ve feedu stačí pohnout palcem a je tu další příspěvek.',
      'A telefon máš pořád u sebe. Když se nudíš, padáš únavou nebo se ti do něčeho nechce, otevřeš ho a ani o tom nepřemýšlíš. Chtít scrollovat míň často nestačí. Rootit zamkne aplikace, ve kterých ti mizí čas, a ty se nemusíš spoléhat jen na pevnou vůli.',
    ],
  },
  how: {
    title: 'Jak přestat s doomscrollingem',
    lead: 'Zkus něco z toho už dnes večer. Na začátek bohatě stačí jedna věc.',
    tips: [
      'Nabíjej telefon v jiné místnosti. Totéž radí Cleveland Clinic: když není po ruce, nesáhneš po něm bezmyšlenkovitě.',
      'Aplikace, ve kterých ti mizí čas, přesuň z plochy nebo se z nich odhlas.',
      'Přepni obrazovku do šedé. Na iPhonu: Nastavení, Zpřístupnění, Zobrazení a velikost textu, Filtry barev a zvol Odstíny šedi. Ve studii s 84 lidmi klesl za týden se šedou obrazovkou denní čas u obrazovky o 20 minut. Telefon ale odemykali stejně často.',
      'Nastav si denní limit: Nastavení, Čas u obrazovky, Limity pro aplikace (nebo Vymezený čas na některých iPhonech s iOS 27).',
      'Rozhodni se, co budeš dělat místo scrollování, ještě než na něj dostaneš chuť.',
    ],
    after: 'Poslední bod je pro nás nejdůležitější. Když jen odložíš telefon, sedíš na gauči bez programu a telefon je pořád hned vedle.',
  },
  living: {
    title: 'Začni žít: co dělat místo scrollování',
    lead: 'Vyber si to, co tě láká dnes. Zítra si můžeš vybrat něco jiného.',
    readGuide: 'Přečíst článek',
  },
  ideas: [
    [
      'Začni se hýbat',
      'Nejsnazší začátek je procházka. Stačí se obout a vyrazit. Nech telefon v kapse a uvidíš, kam dojdeš za deset minut.',
    ],
    [
      'Začni se soustředit',
      'Vyber jeden úkol a dej mu 20 minut, telefon nech v jiné místnosti. Když po něm sáhne ruka, všimni si toho a pokračuj.',
    ],
    ['Začni dýchat', 'Sedni si, zavři oči a tři minuty sleduj dech. Myšlenky budou utíkat. Vrať je a pokračuj.'],
    [
      'Začni číst',
      'Měj knihu tam, kde obvykle scrolluješ. I dvě stránky se počítají. Vyber si, co chceš číst, i kdyby to na nikoho neudělalo dojem.',
    ],
    ['Začni zpomalovat', 'Poslední půlhodinu dne věnuj něčemu bez obrazovky. Umyj nádobí, protáhni se nebo si nachystej věci na zítra.'],
    [
      'Začni volat',
      'Nejspíš máš kamaráda, jehož dovolenou vídáš ve feedu, a přitom jste spolu měsíce nemluvili. Zavolej mu. Jestli je to moc, pošli hlasovku.',
    ],
    [
      'Začni tvořit',
      'Uvař něco nového, kresli, i když to neumíš, vezmi do ruky kytaru. Koníček zaměstná ruce a po večeru ti něco zůstane.',
    ],
  ],
  earn: {
    title: 'Vydělej si čas u obrazovky',
    body: [
      'Rootit stojí na té poslední radě. Vybereš aplikace, které tě vtahují, a ty zůstanou zamčené, dokud si nevyděláš čas. Vyraz na 10 minut ven se zapnutým časovačem a máš na ně 10 minut.',
      'O svůj feed nepřijdeš. Jen nejdřív uděláš něco pro sebe a tvoje rostlinka přitom roste. Tady je, [jak si čas u obrazovky vydělat](/earn-screen-time).',
    ],
  },
  clip: {
    captions: {
      today: 'Máš 30 minut. Klepni na „Vydělat čas“.',
      earn: 'Vyber si činnost, třeba procházku.',
      length: 'Zvol 10 minut a spusť časovač.',
      timer: 'Odlož telefon. Časovač je tady zrychlený.',
      done: 'Hotovo. Přibylo 10 minut.',
      after: 'Zpátky na Dnes a máš 40 minut.',
    },
    play: 'Spustit animaci',
    pause: 'Zastavit animaci',
  },
  week: {
    title: 'První týden, který se dá zvládnout',
    body: [
      'Začni v malém. Prvních pár dní jen nabíjej telefon mimo ložnici. Pak přidej jednu činnost v době, kdy scrolluješ nejvíc. Na konci týdne si nech, co tě bavilo, a zahoď, co připomínalo domácí úkol. Jestli je nejtěžší večer, podívej se, [jak přestat scrollovat před spaním](/blog/how-to-stop-scrolling-at-night).',
      'Občas budeš scrollovat dál. To nevadí a začít znovu můžeš ještě ten večer.',
    ],
  },
  faqTitle: 'Časté otázky',
  faq: [
    [
      'Jak přestat s doomscrollingem v noci?',
      'Nabíjej telefon mimo ložnici. Jestli ho používáš jako budík, pomůže levný obyčejný budík, stejnou výměnu radí i britská Mental Health Foundation. Na místo telefonu dej knihu nebo cokoli jiného, co máš v oblibě.',
    ],
    [
      'Je potřeba smazat sociální sítě?',
      'Ne. Účty si můžeš nechat a jen rozhodovat, kdy je otevřeš. Odhlásit se, přesunout aplikace z plochy nebo je na část dne zamknout: pokaždé to máš ve svých rukou.',
    ],
    [
      'Co dělat místo scrollování?',
      'Začni něčím malým, co je po ruce. Obejdi blok, přečti pár stránek, protáhni se nebo napiš kamarádovi a zeptej se, kdy má čas.',
    ],
    [
      'Jak dlouho trvá přestat?',
      'Žádný pevný počet dní neexistuje. Záleží na tobě, na tvém telefonu a na tom, co se ti zrovna děje v životě. Jeden špatný večer ty dobré nesmaže.',
    ],
    [
      'Jak Rootit funguje?',
      'Vybereš aplikace, které se mají zamknout. Během činnosti běží časovač a každá celá minuta vydělá minutu v aplikacích. Ty minuty utratíš, když chceš zamčenou aplikaci otevřít.',
    ],
    ['Kontroluje Rootit, jestli se to opravdu stalo?', 'Ne. Časovač spoléhá na tvou poctivost.'],
    [
      'Co k Rootitu potřebuju?',
      'iPhone s iOS 18 nebo novějším, povolení pro Čas u obrazovky a předplatné. Cenu a případnou zkušební dobu zdarma uvidíš před potvrzením.',
    ],
  ],
  sourcesTitle: 'Zdroje',
  sources: [
    'Cleveland Clinic: co je doomscrolling a jak přestat (anglicky)',
    'Mental Health Foundation: jak zdravěji sledovat zprávy (anglicky)',
    'Amsterdamská univerzita: studie o šedé obrazovce, 2024 (anglicky)',
  ],
}

export const ARTICLE: Record<Locale, Article> = { en, ru, cs }
