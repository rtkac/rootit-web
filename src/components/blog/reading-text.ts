import type { Locale } from '#/paraglide/runtime'
import type { DemoText } from './earn-demo'

// The article "can't stop scrolling? start reading" in every language of the site. English is the source.
// Every number comes from a source linked at the end of the article; keep the claims no stronger than those.
// The studies of plans were not about scrolling, and nothing here is a diagnosis or medical advice.

/** A word after a number, in each plural form the language has. */
export type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }

export type ReadingArticle = {
  title: string
  metaTitle: string
  description: string
  progress: string
  /** Unit after the number of minutes it takes to read. */
  readTime: string
  book: { lead: string; label: string; pages: [string, string, string, string]; end: string; turn: string; again: string }
  intro: string[]
  app: { title: string; steps: [string, string, string]; demo: string }
  why: { title: string; body: string[] }
  check: {
    title: string
    body: string[]
    lead: string
    items: string[]
    /** For none, one or two, and three or more ticked. */
    results: [string, string, string]
  }
  plan: {
    title: string
    body: string[]
    whenLabel: string
    thenLabel: string
    /** The two halves join into one sentence with a comma. */
    when: string[]
    then: string[]
    copy: string
    copied: string
  }
  steps: { title: string; lead: string; items: [string, string][] }
  calc: {
    title: string
    lead: string
    label: string
    /** After the number of minutes on the slider. */
    perDay: string
    pages: Forms
    books: Forms
    note: string
    /** Around the number of minutes on the slider. */
    earn: [string, string]
  }
  tagline: [string, string]
  ending: string
  demo: DemoText & { title: string; lead: string }
  faqTitle: string
  faq: [string, string][]
  sourcesTitle: string
  sources: [string, string]
  disclaimer: string
  moreTitle: string
}

const en: ReadingArticle = {
  title: 'Can’t stop scrolling? Start reading',
  metaTitle: 'Replace doomscrolling with reading: how to start',
  description:
    'Can’t stop scrolling? How to quit doomscrolling by reading instead with a one page plan, a few small steps and what research says.',
  progress: 'Reading progress',
  readTime: 'min read',
  book: {
    lead: 'A small book with an ending. Turn the pages.',
    label: 'A four page book',
    pages: [
      'This book has four pages. Turn one and see how it feels to know where you are.',
      'Rootit locks the apps you pick. Read with its timer on, and every minute earns a minute back.',
      'At an easy 200 words a minute, ten minutes is about seven pages.',
      'Tonight, leave a book where your phone usually sits.',
    ],
    end: 'The end. A feed never tells you that.',
    turn: 'Turn the page',
    again: 'Read it again',
  },
  intro: [
    'You meant to look for one minute. Then there was another video, another reply, one more post. Your thumb keeps going even after you have stopped enjoying it.',
    'One way out is to give that moment something else with words in it. Here is how to replace doomscrolling with reading, starting smaller than you might expect.',
  ],
  app: {
    title: 'Where Rootit comes in',
    steps: ['The apps you pick stay locked.', 'You read while its timer runs.', 'Each full minute earns a minute in those apps.'],
    demo: 'Try the demo',
  },
  why: {
    title: 'Why can’t I stop scrolling?',
    body: [
      'Mostly because nothing tells you to. A chapter ends and an episode rolls its credits, but a feed just loads the next thing. There are [other ways to stop doomscrolling](/blog/how-to-stop-doomscrolling) too.',
      'The phone is also close by all day. Picking it up can turn into a habit that starts before you have decided anything. If your hand gets there first, [take one slow breath](/blog/stop-scrolling-start-breathing) before you choose. If it mostly happens in bed, [give your phone a bedtime](/blog/how-to-stop-scrolling-at-night).',
    ],
  },
  check: {
    title: 'Are you addicted to social media?',
    body: [
      'No article can tell you that. Social media addiction is not a formal diagnosis. The World Health Organization’s disease classification lists gaming disorder, and it has no separate entry for social media.',
    ],
    lead: 'You can still ask whether your habit suits you. Tap what sounds familiar.',
    items: [
      'I open an app without meaning to.',
      'I stay much longer than I planned.',
      'I scroll in bed and sleep later.',
      'I feel worse afterwards and keep going.',
      'I put off things I care about.',
    ],
    results: [
      'This is not a test and there is no score. Tap anything that fits.',
      'Most people know this one. Pick one moment to change and leave the rest alone.',
      'It sounds like scrolling is taking more than you want to give. Start with the plan below. If it worries you, a professional can help you look at it.',
    ],
  },
  plan: {
    title: 'How to quit doomscrolling: decide before the moment',
    body: [
      'Decide ahead of time what you will do. One sentence is enough: “When I get into bed, I will read one page.” When the moment comes, there is nothing left to figure out. A review of 94 tests found that plans like this helped people follow through. The tests were not about phones.',
    ],
    whenLabel: 'When this happens',
    thenLabel: 'I will',
    when: ['When I get into bed', 'When I sit on the sofa after work', 'When I am waiting somewhere', 'When I wake up'],
    then: ['I will read one page.', 'I will read for ten minutes.', 'I will learn five new words.'],
    copy: 'Copy my plan',
    copied: 'Copied',
  },
  steps: {
    title: 'How to start reading again',
    lead: 'Start so small that skipping it would feel silly.',
    items: [
      ['Pick something you want to read', 'A thriller counts. So does a cookbook, a comic or a long article.'],
      ['Put it where you scroll', 'By the bed, on the sofa, next to the toilet.'],
      ['Move the phone', 'Another room is best. Across the room is a good start.'],
      ['Read one page', 'You may stop there. Often you will not want to.'],
      ['Stop while you still enjoy it', 'Leave a bookmark in a good place, so coming back is easy.'],
    ],
  },
  calc: {
    title: 'What could your scrolling time hold?',
    lead: 'Move the slider to the time you would like to give to reading.',
    label: 'Minutes a day',
    perDay: 'min a day',
    pages: { one: 'page a week', other: 'pages a week' },
    books: { one: 'book a year', other: 'books a year' },
    note: 'A rough sum at 200 words a minute, 300 words a page and 90,000 words a book. Your pace and your books will differ.',
    earn: ['In Rootit, that reading would also earn you', 'minutes a day in your locked apps.'],
  },
  tagline: ['A feed always asks for one more.', 'A book lets you finish.'],
  ending: 'So tonight, pick one thing to read and put it where you usually scroll. One page is enough to begin.',
  demo: {
    title: 'Try it: read and earn time',
    lead: 'In Rootit, the apps you pick stay locked until you earn time. Choose Reading or another Learn activity and start the timer. In this demo it runs faster.',
    label: 'Rootit demo',
    reset: 'Start again',
    captions: {
      pick: 'Pick Reading or another activity.',
      length: 'Choose how long, then start the timer.',
      timer: 'Put the phone down. The timer is sped up in this demo.',
      done: 'Done. Tap Finish.',
      today: 'Your new balance is on Today.',
    },
    questions: {
      reading: 'How long would you like to read?',
      study: 'How long would you like to study?',
      practice: 'How long would you like to practice?',
      language: 'How long would you like to practise a language?',
      music: 'How long would you like to enjoy music?',
    },
  },
  faqTitle: 'Questions people ask',
  faq: [
    [
      'How do I stop doomscrolling?',
      'Decide in advance what you will do in the moment you usually scroll, keep that thing within reach and put the phone further away. Reading one page is a small place to start.',
    ],
    [
      'Can reading replace doomscrolling?',
      'For some of your evening, yes. A book or a long article gives you something to follow and a clear place to stop.',
    ],
    [
      'What if I cannot concentrate on a book?',
      'Read one page, or one paragraph. Short stories and comics count. Add more when it feels easy.',
    ],
    ['Do ebooks and audiobooks count?', 'Yes, if you want them to. An e reader or an audiobook away from your feed can be a good way in.'],
    [
      'Does Rootit check that I read?',
      'No. Rootit runs a timer while you read and relies on your honesty. Each full minute earns one minute of app time, with up to 90 minutes in one Reading timer and 180 a day.',
    ],
  ],
  sourcesTitle: 'Sources',
  sources: ['World Health Organization: gaming disorder', 'Gollwitzer and Sheeran (2006): if, then plans'],
  disclaimer: 'This article is general information, not medical advice.',
  moreTitle: 'Keep reading',
}

const ru: ReadingArticle = {
  title: 'Не можешь перестать листать? Начни читать',
  metaTitle: 'Чтение вместо думскроллинга: как начать',
  description:
    'Не получается перестать листать? Как заменить думскроллинг чтением: план на одну страницу, несколько простых шагов и что говорят исследования.',
  progress: 'Сколько прочитано',
  readTime: 'мин чтения',
  book: {
    lead: 'Маленькая книга, у которой есть конец. Листай.',
    label: 'Книга из четырёх страниц',
    pages: [
      'В этой книге четыре страницы. Переверни одну: приятно знать, где ты сейчас.',
      'Rootit блокирует выбранные приложения. Читай с его таймером, и каждая минута вернётся минутой в приложениях.',
      'Если читать спокойно, 200 слов в минуту, за десять минут выйдет около семи страниц.',
      'Сегодня вечером положи книгу туда, где обычно лежит телефон.',
    ],
    end: 'Конец. Лента такого никогда не скажет.',
    turn: 'Перевернуть страницу',
    again: 'Прочитать ещё раз',
  },
  intro: [
    'Казалось, это на минутку. Потом ещё одно видео, ещё один ответ, ещё один пост. Палец листает и тогда, когда удовольствия уже нет.',
    'Один из выходов: занять этот момент другими словами. Вот как заменить думскроллинг чтением и начать с малого, с совсем малого.',
  ],
  app: {
    title: 'Чем помогает Rootit',
    steps: ['Выбранные приложения заблокированы.', 'Ты читаешь, пока идёт таймер.', 'Каждая полная минута даёт минуту в этих приложениях.'],
    demo: 'Попробовать демо',
  },
  why: {
    title: 'Почему не получается перестать листать?',
    body: [
      'В основном потому, что ничто не подсказывает остановиться. Глава заканчивается, в сериале идут титры, а лента просто подгружает следующее. Есть и [другие способы перестать думскроллить](/blog/how-to-stop-doomscrolling).',
      'К тому же телефон весь день под рукой. Потянуться за ним может стать привычкой, которая срабатывает раньше любого решения. Если рука успевает раньше, [сделай один медленный вдох](/blog/stop-scrolling-start-breathing) и тогда выбирай. Если это чаще всего бывает в кровати, [убирай телефон за полчаса до сна](/blog/how-to-stop-scrolling-at-night).',
    ],
  },
  check: {
    title: 'Есть ли у тебя зависимость от соцсетей?',
    body: [
      'Статья этого не скажет. Зависимость от соцсетей не является официальным диагнозом. В классификации болезней Всемирной организации здравоохранения есть игровое расстройство, а отдельного пункта про соцсети нет.',
    ],
    lead: 'Зато можно спросить себя, устраивает ли тебя эта привычка. Отметь знакомое.',
    items: [
      'Открываю приложение, хотя не собираюсь.',
      'Зависаю намного дольше, чем планирую.',
      'Листаю в кровати и засыпаю позже.',
      'После ленты мне хуже, но я продолжаю.',
      'Откладываю то, что мне важно.',
    ],
    results: [
      'Это не тест, баллов здесь нет. Отмечай всё, что подходит.',
      'Такое знакомо почти всем. Выбери один момент, чтобы изменить его, а остальное не трогай.',
      'Похоже, лента забирает больше, чем тебе хочется отдавать. Начни с плана ниже. Если это тревожит, разобраться поможет специалист.',
    ],
  },
  plan: {
    title: 'Как бросить думскроллинг: реши заранее',
    body: [
      'Реши заранее, что будешь делать. Хватит одной фразы: «Когда лягу в кровать, прочитаю одну страницу». Придёт этот момент, и думать уже не нужно. Такие планы изучали в 94 проверках, и они помогали людям делать задуманное. Телефонов эти проверки не касались.',
    ],
    whenLabel: 'Когда это случается',
    thenLabel: 'Что я сделаю',
    when: ['Когда лягу в кровать', 'Когда сяду на диван после работы', 'Когда придётся ждать', 'Когда проснусь'],
    then: ['прочитаю одну страницу.', 'почитаю десять минут.', 'выучу пять новых слов.'],
    copy: 'Скопировать план',
    copied: 'Скопировано',
  },
  steps: {
    title: 'Как снова начать читать',
    lead: 'Начни с такого малого, что пропустить было бы смешно.',
    items: [
      ['Выбери то, что хочется читать', 'Триллер считается. Кулинарная книга, комикс или длинная статья тоже.'],
      ['Положи туда, где листаешь', 'К кровати, на диван, в туалет.'],
      ['Убери телефон', 'Лучше всего в другую комнату. Для начала хватит дальнего угла.'],
      ['Прочитай одну страницу', 'На этом можно остановиться. Часто и не захочется.'],
      ['Остановись, пока интересно', 'Оставь закладку на хорошем месте, чтобы легко было вернуться.'],
    ],
  },
  calc: {
    title: 'Что поместится во время, которое уходит на ленту?',
    lead: 'Передвинь ползунок на время, которое хочется отдать чтению.',
    label: 'Минут в день',
    perDay: 'мин в день',
    pages: { one: 'страница в неделю', few: 'страницы в неделю', many: 'страниц в неделю', other: 'страницы в неделю' },
    books: { one: 'книга в год', few: 'книги в год', many: 'книг в год', other: 'книги в год' },
    note: 'Примерный расчёт: 200 слов в минуту, 300 слов на странице и 90 000 слов в книге. У тебя и твоих книг всё может быть иначе.',
    earn: ['В Rootit это чтение ещё и принесло бы тебе', 'мин в день в заблокированных приложениях.'],
  },
  tagline: ['Лента всегда просит ещё.', 'Книгу можно дочитать.'],
  ending: 'Так что сегодня вечером выбери, что почитать, и положи туда, где обычно листаешь. Для начала хватит одной страницы.',
  demo: {
    title: 'Попробуй: читай и зарабатывай время',
    lead: 'В Rootit выбранные приложения заблокированы, пока ты не заработаешь время. Выбери «Чтение» или другое занятие из раздела «Учёба» и запусти таймер. В этом демо он идёт быстрее.',
    label: 'Демо Rootit',
    reset: 'Начать заново',
    captions: {
      pick: 'Выбери «Чтение» или другое занятие.',
      length: 'Выбери длительность и запусти таймер.',
      timer: 'Отложи телефон. В демо таймер ускорен.',
      done: 'Готово. Нажми «Завершить».',
      today: 'Новый баланс виден на «Сегодня».',
    },
    questions: {
      reading: 'Как долго ты хочешь читать?',
      study: 'Как долго ты хочешь учиться?',
      practice: 'Как долго ты хочешь практиковаться?',
      language: 'Как долго ты хочешь изучать язык?',
      music: 'Как долго ты хочешь заниматься музыкой?',
    },
  },
  faqTitle: 'Частые вопросы',
  faq: [
    [
      'Как перестать думскроллить?',
      'Заранее реши, что будешь делать в тот момент, когда обычно листаешь, держи это под рукой, а телефон подальше. Одна страница книги подойдёт для начала.',
    ],
    [
      'Может ли чтение заменить думскроллинг?',
      'На часть вечера да. Книга или длинная статья дают за чем следить и понятное место, где остановиться.',
    ],
    [
      'Что делать, если на книге не получается сосредоточиться?',
      'Прочитай страницу или абзац. Рассказы и комиксы считаются. Добавляй, когда станет легко.',
    ],
    [
      'Электронные и аудиокниги считаются?',
      'Да, если так тебе нравится. Читалка или аудиокнига в стороне от ленты может стать хорошим началом.',
    ],
    [
      'Проверяет ли Rootit, что я читаю?',
      'Нет. Rootit запускает таймер, пока ты читаешь, и полагается на твою честность. Каждая полная минута даёт минуту в приложениях: один таймер «Чтение» длится до 90 минут, за день до 180.',
    ],
  ],
  sourcesTitle: 'Источники',
  sources: ['ВОЗ: игровое расстройство (на английском)', 'Gollwitzer и Sheeran (2006): планы «если, то» (на английском)'],
  disclaimer: 'Эта статья даёт общую информацию и не является медицинской рекомендацией.',
  moreTitle: 'Читать дальше',
}

const cs: ReadingArticle = {
  title: 'Nejde přestat scrollovat? Začni číst',
  metaTitle: 'Čtení místo doomscrollingu: jak začít',
  description: 'Nejde ti přestat scrollovat? Jak nahradit doomscrolling čtením: plán na jednu stránku, pár malých kroků a co říká výzkum.',
  progress: 'Kolik máš přečteno',
  readTime: 'min čtení',
  book: {
    lead: 'Malá knížka, která má konec. Obracej stránky.',
    label: 'Knížka o čtyřech stránkách',
    pages: [
      'Tahle knížka má čtyři stránky. Otoč jednu. Je příjemné vědět, kde jsi.',
      'Rootit zamkne aplikace, které vybereš. Čti se spuštěným časovačem a za každou minutu získáš minutu zpátky.',
      'Když čteš v klidu 200 slov za minutu, je to za deset minut asi sedm stránek.',
      'Dnes večer polož knížku tam, kde obvykle leží telefon.',
    ],
    end: 'Konec. Tohle ti feed nikdy neřekne.',
    turn: 'Otočit stránku',
    again: 'Přečíst znovu',
  },
  intro: [
    'Mělo to být jen na minutu. Pak další video, další odpověď, ještě jeden příspěvek. Palec jede dál, i když už tě to nebaví.',
    'Jedna cesta ven je dát té chvíli jiná slova. Tady je, jak nahradit doomscrolling čtením a začít v menším, než možná čekáš.',
  ],
  app: {
    title: 'S čím pomůže Rootit',
    steps: ['Vybrané aplikace zůstanou zamčené.', 'Ty čteš a běží časovač.', 'Každá celá minuta vydělá minutu v těchto aplikacích.'],
    demo: 'Vyzkoušet ukázku',
  },
  why: {
    title: 'Proč nejde přestat scrollovat?',
    body: [
      'Hlavně proto, že tě nic nezastaví. Kapitola skončí, u seriálu naskočí titulky, ale feed prostě načte další věc. Existují i [další způsoby, jak přestat s doomscrollingem](/blog/how-to-stop-doomscrolling).',
      'Telefon je navíc celý den po ruce. Sáhnout po něm se může stát zvykem, který se spustí dřív, než se vůbec rozhodneš. Když je ruka rychlejší, [jednou se pomalu nadechni](/blog/stop-scrolling-start-breathing) a teprve pak si vyber. Jestli se to děje hlavně v posteli, [odlož telefon půl hodiny před spaním](/blog/how-to-stop-scrolling-at-night).',
    ],
  },
  check: {
    title: 'Máš závislost na sociálních sítích?',
    body: [
      'To ti žádný článek neřekne. Závislost na sociálních sítích není oficiální diagnóza. Klasifikace nemocí Světové zdravotnické organizace uvádí poruchu hraní her, samostatnou položku pro sociální sítě nemá.',
    ],
    lead: 'Můžeš se ale zeptat, jestli ti ten zvyk vyhovuje. Klepni na to, co znáš.',
    items: [
      'Otevřu aplikaci a ani nevím proč.',
      'Zůstanu mnohem déle, než plánuju.',
      'Scrolluju v posteli a usínám později.',
      'Je mi potom hůř, a stejně pokračuju.',
      'Odkládám věci, na kterých mi záleží.',
    ],
    results: [
      'Není to test a nic se neboduje. Označ všechno, co sedí.',
      'Tohle zná skoro každý. Vyber si jednu chvíli, kterou změníš, a zbytek nech být.',
      'Vypadá to, že ti scrollování bere víc, než mu chceš dát. Začni plánem níž. Jestli tě to trápí, pomůže ti to probrat odborník.',
    ],
  },
  plan: {
    title: 'Jak přestat s doomscrollingem: rozhodni se předem',
    body: [
      'Rozhodni se dopředu, co uděláš. Stačí jedna věta: „Když si lehnu do postele, přečtu si jednu stránku.“ Až ta chvíle přijde, nemusíš už nic vymýšlet. Takové plány prověřilo 94 testů a lidem pomáhaly udělat to, co si předsevzali. Telefonů se ale ty testy netýkaly.',
    ],
    whenLabel: 'Když se stane tohle',
    thenLabel: 'Udělám',
    when: ['Když si lehnu do postele', 'Když si po práci sednu na gauč', 'Když budu někde čekat', 'Když se probudím'],
    then: ['přečtu si jednu stránku.', 'budu si deset minut číst.', 'naučím se pět nových slov.'],
    copy: 'Zkopírovat plán',
    copied: 'Zkopírováno',
  },
  steps: {
    title: 'Jak se vrátit ke čtení',
    lead: 'Začni tak málem, že by bylo legrační to vynechat.',
    items: [
      ['Vyber si, co chceš číst', 'Thriller se počítá. Kuchařka, komiks nebo dlouhý článek taky.'],
      ['Dej to tam, kde scrolluješ', 'K posteli, na gauč, na záchod.'],
      ['Přesuň telefon', 'Nejlepší je jiná místnost. Pro začátek stačí druhý konec pokoje.'],
      ['Přečti jednu stránku', 'Tam můžeš skončit. Často se ti ani nebude chtít.'],
      ['Skonči, dokud tě to baví', 'Nech záložku na dobrém místě, ať se snadno vrátíš.'],
    ],
  },
  calc: {
    title: 'Co by se vešlo do času, který bere scrollování?',
    lead: 'Posuň jezdec na čas, který chceš věnovat čtení.',
    label: 'Minut denně',
    perDay: 'min denně',
    pages: { one: 'stránka týdně', few: 'stránky týdně', other: 'stránek týdně' },
    books: { one: 'kniha za rok', few: 'knihy za rok', other: 'knih za rok' },
    note: 'Hrubý odhad: 200 slov za minutu, 300 slov na stránku a 90 000 slov na knihu. Tvoje tempo i knihy budou jiné.',
    earn: ['V Rootitu by ti to čtení navíc vydělalo', 'min denně v zamčených aplikacích.'],
  },
  tagline: ['Feed chce pořád ještě jedno.', 'Knihu můžeš dočíst.'],
  ending: 'Tak si dnes večer vyber něco ke čtení a dej to tam, kde obvykle scrolluješ. Na začátek stačí jedna stránka.',
  demo: {
    title: 'Vyzkoušej: čti a vydělej si čas',
    lead: 'V Rootitu zůstanou vybrané aplikace zamčené, dokud si nevyděláš čas. Vyber Čtení nebo jinou aktivitu z kategorie Učení a spusť časovač. V této ukázce běží rychleji.',
    label: 'Ukázka Rootitu',
    reset: 'Začít znovu',
    captions: {
      pick: 'Vyber Čtení nebo jinou aktivitu.',
      length: 'Zvol délku a spusť časovač.',
      timer: 'Odlož telefon. V ukázce je časovač zrychlený.',
      done: 'Hotovo. Klepni na Dokončit.',
      today: 'Nový zůstatek najdeš na obrazovce Dnes.',
    },
    questions: {
      reading: 'Jak dlouho chceš číst?',
      study: 'Jak dlouho se chceš učit?',
      practice: 'Jak dlouho chceš cvičit?',
      language: 'Jak dlouho se chceš učit jazyk?',
      music: 'Jak dlouho se chceš věnovat hudbě?',
    },
  },
  faqTitle: 'Časté otázky',
  faq: [
    [
      'Jak přestat s doomscrollingem?',
      'Rozhodni se předem, co uděláš ve chvíli, kdy obvykle scrolluješ, měj to po ruce a telefon dej dál. Jedna stránka knihy je na začátek dost.',
    ],
    ['Může čtení nahradit doomscrolling?', 'Na část večera ano. Kniha nebo dlouhý článek ti dá co sledovat a jasné místo, kde skončit.'],
    ['Co když se na knihu nesoustředím?', 'Přečti stránku nebo odstavec. Povídky i komiksy se počítají. Přidej, až to půjde lehce.'],
    [
      'Počítají se elektronické knihy a audioknihy?',
      'Ano, pokud ti vyhovují. Čtečka nebo audiokniha stranou od feedu může být dobrý začátek.',
    ],
    [
      'Kontroluje Rootit, že čtu?',
      'Ne. Rootit během čtení spustí časovač a spoléhá na tvou poctivost. Každá celá minuta vydělá minutu v aplikacích: jeden časovač Čtení může mít až 90 minut a za den až 180.',
    ],
  ],
  sourcesTitle: 'Zdroje',
  sources: ['WHO: porucha hraní her (anglicky)', 'Gollwitzer a Sheeran (2006): plány „když, tak“ (anglicky)'],
  disclaimer: 'Tento článek nabízí obecné informace, nejde o lékařské doporučení.',
  moreTitle: 'Čti dál',
}

export const READING: Record<Locale, ReadingArticle> = { en, ru, cs }
