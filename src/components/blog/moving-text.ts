import type { Locale } from '#/paraglide/runtime'

// The article "stop scrolling, start moving" in every language of the site. English is the source.
// Claims about health come from the WHO and CDC pages linked at the end of the article; keep them no stronger than those.

export type MoveId = 'walk' | 'run' | 'workout' | 'stretch' | 'dog-walk' | 'cycling' | 'yoga' | 'swim'

type Block = { title: string; lead: string }

export type MovingArticle = {
  title: string
  description: string
  readTime: string
  progress: string
  intro: string[]
  tocTitle: string
  /** Jump links, in the order of the sections: why, benefits, start, ways, routine, scrolling, demo, week. */
  toc: string[]
  why: { title: string; body: string[] }
  /** Cards in order: mood, attention, anxiety, sleep, time away from the screen. */
  benefits: Block & { items: [string, string][] }
  start: Block & { steps: [string, string][]; note: string }
  /** Cards in order: walking, workouts, gentle movement, outdoors. */
  ways: Block & { howLabel: string; items: { title: string; text: string; how: string[] }[] }
  /** Rows: time, exercise, how to do it. */
  routine: Block & { rows: [string, string, string][]; note: string }
  scrolling: { title: string; body: string[]; tips: string[]; link: string }
  demo: Block & {
    label: string
    reset: string
    captions: { pick: string; length: string; timer: string; done: string; today: string }
    /** The app's "How long would you like to …?" for each activity. */
    questions: Record<MoveId, string>
  }
  week: Block & {
    days: [string, string][]
    /** Unit after a number of minutes, and the label of a day's running total. */
    min: string
    total: string
    growth: { title: string; body: string; stages: [string, string, string, string, string] }
  }
  feel: { title: string; body: string[] }
  sourcesTitle: string
  sources: [string, string]
  faqTitle: string
  faq: [string, string][]
}

const en: MovingArticle = {
  title: 'Stop scrolling, start moving: how walks and workouts help you feel better',
  description:
    'How to stop doomscrolling and start moving: simple walks and workouts that help you feel better, with a 10 minute routine and a 7 day plan.',
  readTime: '8 min read',
  progress: 'Reading progress',
  intro: [
    'You sit down for five minutes with your phone. An hour later your shoulders are stiff, your head feels full and you are somehow more tired than before.',
    'A walk or a short workout is one of the simplest ways out of that. You do not need a gym, special clothes or a lot of willpower. This guide shows what moving can do for you, how to start moving today and what to do when the sofa wins.',
  ],
  tocTitle: 'In this guide',
  toc: [
    'Why scrolling drains you',
    'Benefits',
    'How to start',
    'Ways to move',
    '10 minute routine',
    'Stop scrolling',
    'Try it',
    '7 day plan',
  ],
  why: {
    title: 'Why scrolling rarely helps you feel better',
    body: [
      'Scrolling feels like a break, but your body stays folded on the sofa and your eyes stay on a small screen. The feed jumps from a joke to bad news to someone’s holiday in seconds.',
      'Many people notice they put the phone down flat and restless. Moving gives you a different kind of break: your eyes look further, you breathe deeper and your mind gets one simple job.',
    ],
  },
  benefits: {
    title: 'How walks and workouts help you feel better',
    lead: 'Some of this you can notice the same day. The rest builds up over weeks.',
    items: [
      [
        'A better mood',
        'If you are wondering how to be happier, this is a good place to start. According to the World Health Organization, regular activity reduces symptoms of depression and anxiety and supports well being.',
      ],
      [
        'Clearer thinking and attention span',
        'Regular movement supports thinking and learning. A walk without your phone is also practice in staying with one thing. It will not rebuild your attention span overnight.',
      ],
      [
        'Less worry right away',
        'The CDC notes that adults can feel less anxious for a while after a single session of moderate or harder activity.',
      ],
      [
        'Better sleep',
        'People who move tend to sleep better. Trading the late scroll for an evening walk also gets the screen out of your face.',
      ],
      [
        'Time back from your phone',
        'Every minute you spend walking or training is a minute the feed does not get. That adds up faster than you expect.',
      ],
    ],
  },
  start: {
    title: 'How to start moving today',
    lead: 'Keep the first try so small that it feels almost silly.',
    steps: [
      ['Pick one activity', 'Choose the one you dislike least. A walk is fine. So is dancing in your kitchen.'],
      ['Set it to 10 minutes', 'Ten minutes fits before breakfast, at lunch or after work. You can always go longer.'],
      [
        'Tie it to something you already do',
        'Walk after your morning coffee. Stretch after you brush your teeth. The old habit reminds you of the new one.',
      ],
      ['Get things ready early', 'Put your shoes by the door or your mat on the floor the night before.'],
      ['Leave the phone behind', 'Keep it at home or deep in a bag. If you want music, start it first and put the screen away.'],
      [
        'Notice how you feel after',
        'Ask yourself one question: better, same or worse? That better feeling is what brings you back tomorrow.',
      ],
    ],
    note: 'For your health, the WHO suggests adults aim for at least 150 minutes of moderate activity a week. That is about 22 minutes a day. If you are far from it now, any amount is a good start.',
  },
  ways: {
    title: 'Pick your way to move',
    lead: 'The best workout is one you will actually do again.',
    howLabel: 'How to do it',
    items: [
      {
        title: 'Walking',
        text: 'The easiest start. A walk with your dog counts too.',
        how: [
          'Walk out for 5 minutes, then walk back.',
          'Go fast enough that you can talk but not sing.',
          'Look at things far away: trees, roofs, the sky.',
        ],
      },
      {
        title: 'Workouts and running',
        text: 'For days when your head is loud and you want to get it all out.',
        how: ['Warm up for 2 minutes.', 'Try 1 minute of jogging and 2 minutes of walking, 5 times.', 'Or do the 10 minute routine below.'],
      },
      {
        title: 'Yoga and stretching',
        text: 'For stiff necks, tired evenings and low energy.',
        how: [
          'Roll your shoulders 10 times.',
          'Reach up high, then fold forward with soft knees.',
          'Take 5 slow breaths in each position.',
        ],
      },
      {
        title: 'Cycling and swimming',
        text: 'For when you want fresh air, water or a change of scenery.',
        how: [
          'Plan a short loop you already know.',
          'Start slow for the first 5 minutes.',
          'Pack your bag or check your tyres the night before.',
        ],
      },
    ],
  },
  routine: {
    title: 'A 10 minute routine you can do at home',
    lead: 'No equipment. Go at your own speed and rest whenever you need to.',
    rows: [
      ['2 min', 'March on the spot', 'Lift your knees and swing your arms.'],
      ['2 min', 'Squats', 'Sit back as if onto a chair, then stand up.'],
      ['2 min', 'Wall push ups', 'Hands on the wall, body straight, bend your elbows.'],
      ['2 min', 'Step back lunges', 'Alternate legs. Hold a chair if you wobble.'],
      ['2 min', 'Stretch and breathe', 'Reach up, fold down and slow your breathing.'],
    ],
    note: 'Stop if something hurts. If you have a health condition, ask a doctor what is safe for you.',
  },
  scrolling: {
    title: 'How to stop doomscrolling long enough to move',
    body: [
      'The hardest part is the first ten seconds, when your thumb already knows where to go. Make those seconds easier before they happen.',
    ],
    tips: [
      'Charge your phone outside the room where you sleep.',
      'Move the apps you lose time in off your home screen.',
      'Say the rule out loud: first I move, then I scroll.',
      'Let an app hold the rule for you. Rootit locks the apps you choose until you earn time.',
    ],
    link: 'Read more ways to stop doomscrolling',
  },
  demo: {
    title: 'Try it: move first, scroll later',
    lead: 'This is how it works in Rootit. Pick an activity and a length. The timer here runs fast, so you only wait a few seconds.',
    label: 'Rootit demo',
    reset: 'Start again',
    captions: {
      pick: 'Tap an activity.',
      length: 'Choose how long, then start the timer.',
      timer: 'Put the phone down. The timer is sped up here.',
      done: 'Done. Tap Finish.',
      today: 'Your new balance is on Today.',
    },
    questions: {
      walk: 'How long would you like to walk?',
      run: 'How long would you like to run?',
      workout: 'How long would you like to work out?',
      stretch: 'How long would you like to stretch?',
      'dog-walk': 'How long would you like to walk the dog?',
      cycling: 'How long would you like to cycle?',
      yoga: 'How long would you like to do yoga?',
      swim: 'How long would you like to swim?',
    },
  },
  week: {
    title: 'Your first 7 days',
    lead: 'Small steps on purpose. If you miss a day, carry on with the next one.',
    days: [
      ['Day 1', 'Walk for 10 minutes without looking at your phone.'],
      ['Day 2', 'Stretch for 5 minutes before you open any feed.'],
      ['Day 3', 'Walk for 15 minutes. Take a street you do not usually take.'],
      ['Day 4', 'Try the 10 minute routine.'],
      ['Day 5', 'Call a friend and walk for 20 minutes while you talk.'],
      ['Day 6', 'Try something new for 30 minutes: a bike ride, a swim or a yoga video.'],
      ['Day 7', 'Do your favourite again, this time for 30 minutes.'],
    ],
    min: 'min',
    total: 'Total',
    growth: {
      title: 'How your plant grows in Rootit',
      body: 'The plant grows with all the minutes you have ever earned. Follow this week with the timer and you earn 120 minutes, enough to turn your seed into a sprout. The later stages take more weeks.',
      stages: ['Seed', 'Sprout', 'Seedling', 'Young plant', 'Flowering'],
    },
  },
  feel: {
    title: 'How to feel better on a bad day',
    body: [
      'Some days even a walk sounds like too much. Make it smaller. Stand by an open window for a minute, or walk to the end of the street and back. On those days [a simple breathing technique](/blog/stop-scrolling-start-breathing) is a fine start too.',
      'Feeling better is rarely a straight line. If you feel low or anxious most days for two weeks or more, talk to a doctor or a therapist. Moving helps, and it works alongside proper care.',
    ],
  },
  sourcesTitle: 'Sources',
  sources: ['World Health Organization: physical activity', 'CDC: benefits of physical activity'],
  faqTitle: 'Questions people ask',
  faq: [
    [
      'Can a walk really help you feel better?',
      'It often does. Activity can lower anxiety for a while after a single session, and regular movement supports mood over time.',
    ],
    [
      'How much do I need to move?',
      'The WHO suggests at least 150 minutes of moderate activity a week for adults. Ten minutes a day is a fine first step.',
    ],
    [
      'Does exercise improve attention span?',
      'Regular activity supports thinking and learning. How much you notice differs from person to person, so treat it as one helpful habit among several.',
    ],
    [
      'How do I stop scrolling and start moving?',
      'Decide what you will do before you pick up the phone, keep it short and make the apps a bit harder to open.',
    ],
    [
      'How does Rootit help?',
      'You choose the apps to lock. You run a timer while you walk or work out, and each full minute earns one minute in those apps. The timer relies on your honesty.',
    ],
  ],
}

const ru: MovingArticle = {
  title: 'Хватит листать, пора двигаться: как прогулки и тренировки помогают чувствовать себя лучше',
  description:
    'Как перестать думскроллить и начать двигаться: простые прогулки и тренировки, чтобы чувствовать себя лучше, зарядка на 10 минут и план на 7 дней.',
  readTime: '8 мин чтения',
  progress: 'Сколько прочитано',
  intro: [
    'Присесть с телефоном на пять минут. Через час плечи затекли, голова тяжёлая, а усталости стало только больше.',
    'Прогулка или короткая тренировка: один из самых простых выходов. Не нужны ни спортзал, ни особая одежда, ни железная воля. Здесь о том, что даёт движение, как начать двигаться уже сегодня и что делать, когда диван побеждает.',
  ],
  tocTitle: 'О чём статья',
  toc: [
    'Почему лента выматывает',
    'Польза',
    'Как начать',
    'Как двигаться',
    'Зарядка на 10 минут',
    'Меньше листать',
    'Попробовать',
    'План на 7 дней',
  ],
  why: {
    title: 'Почему от ленты редко становится лучше',
    body: [
      'Кажется, что это отдых, но тело так и лежит скрючившись, а глаза смотрят в маленький экран. За секунды лента прыгает от шутки к плохим новостям и к чьему-то отпуску.',
      'Многие замечают, что после этого внутри пусто и неспокойно. Движение даёт другой отдых: взгляд уходит вдаль, дыхание становится глубже, а голове достаётся одно простое дело.',
    ],
  },
  benefits: {
    title: 'Как прогулки и тренировки помогают чувствовать себя лучше',
    lead: 'Кое-что заметно в тот же день. Остальное накапливается неделями.',
    items: [
      [
        'Настроение лучше',
        'Если хочется понять, как стать счастливее, это хорошее начало. По данным Всемирной организации здравоохранения, регулярная активность уменьшает симптомы депрессии и тревоги и поддерживает хорошее самочувствие.',
      ],
      [
        'Ясная голова и внимание',
        'Регулярное движение помогает думать и учиться. А прогулка без телефона тренирует умение держаться одного дела. За одну ночь внимание не вернётся.',
      ],
      [
        'Меньше тревоги сразу',
        'По данным CDC, уже после одной тренировки средней или высокой нагрузки у взрослых тревога может на время стихнуть.',
      ],
      ['Крепче сон', 'Кто двигается, обычно лучше спит. А вечерняя прогулка вместо ленты ещё и убирает экран от лица.'],
      ['Время, отнятое у телефона', 'Каждая минута прогулки или тренировки не досталась ленте. Набегает быстрее, чем кажется.'],
    ],
  },
  start: {
    title: 'Как начать двигаться уже сегодня',
    lead: 'Пусть первая попытка будет такой маленькой, что почти смешно.',
    steps: [
      ['Выбери одно занятие', 'То, что раздражает меньше всего. Прогулка подойдёт. Танцы на кухне тоже.'],
      ['Заложи 10 минут', 'Десять минут влезут до завтрака, в обед или после работы. Дольше можно всегда.'],
      ['Привяжи к тому, что уже делаешь', 'Прогулка после утреннего кофе, растяжка после чистки зубов. Старая привычка напомнит о новой.'],
      ['Приготовь всё заранее', 'С вечера поставь обувь к двери или расстели коврик.'],
      ['Оставь телефон в стороне', 'Дома или на дне рюкзака. Хочется музыку: включи заранее и убери экран.'],
      ['Заметь, как тебе после', 'Один вопрос: лучше, так же или хуже? Ради этого «лучше» завтра захочется повторить.'],
    ],
    note: 'Для здоровья ВОЗ советует взрослым не меньше 150 минут умеренной активности в неделю. Это около 22 минут в день. Если пока далеко, любое количество уже начало.',
  },
  ways: {
    title: 'Выбери, как двигаться',
    lead: 'Лучшая тренировка та, которую захочется повторить.',
    howLabel: 'Как это делать',
    items: [
      {
        title: 'Ходьба',
        text: 'Самое простое начало. Прогулка с собакой тоже считается.',
        how: [
          'Иди 5 минут от дома, потом обратно.',
          'Темп такой, чтобы говорить можно, а петь уже нет.',
          'Смотри вдаль: деревья, крыши, небо.',
        ],
      },
      {
        title: 'Тренировки и бег',
        text: 'Для дней, когда в голове шумно и хочется всё это выплеснуть.',
        how: ['Разминка 2 минуты.', '1 минута бега и 2 минуты шагом, 5 раз.', 'Или зарядка на 10 минут ниже.'],
      },
      {
        title: 'Йога и растяжка',
        text: 'Для затёкшей шеи, усталых вечеров и дней без сил.',
        how: ['10 кругов плечами.', 'Потянись вверх, потом наклонись с мягкими коленями.', '5 медленных вдохов в каждом положении.'],
      },
      {
        title: 'Велосипед и плавание',
        text: 'Когда хочется воздуха, воды или новых видов.',
        how: ['Выбери короткий знакомый круг.', 'Первые 5 минут без спешки.', 'С вечера собери сумку или проверь шины.'],
      },
    ],
  },
  routine: {
    title: 'Зарядка на 10 минут дома',
    lead: 'Без снаряжения. Двигайся в своём темпе и отдыхай, когда нужно.',
    rows: [
      ['2 мин', 'Шаг на месте', 'Поднимай колени и маши руками.'],
      ['2 мин', 'Приседания', 'Садись назад, будто на стул, и вставай.'],
      ['2 мин', 'Отжимания от стены', 'Ладони на стене, тело прямое, сгибай локти.'],
      ['2 мин', 'Выпады назад', 'Ноги по очереди. Если шатает, держись за стул.'],
      ['2 мин', 'Растяжка и дыхание', 'Потянись вверх, наклонись и замедли дыхание.'],
    ],
    note: 'Если что-то болит, остановись. Если есть проблемы со здоровьем, спроси у врача, что тебе можно.',
  },
  scrolling: {
    title: 'Как перестать думскроллить, чтобы успеть подвигаться',
    body: ['Труднее всего первые десять секунд, когда палец уже сам знает, куда нажать. Сделай эти секунды проще заранее.'],
    tips: [
      'Заряжай телефон не там, где спишь.',
      'Убери приложения, в которых пропадает время, с главного экрана.',
      'Скажи правило вслух: сначала двигаюсь, потом листаю.',
      'Пусть за правилом следит приложение. Rootit блокирует выбранные приложения, пока ты не заработаешь время.',
    ],
    link: 'Ещё способы перестать думскроллить',
  },
  demo: {
    title: 'Попробуй: сначала движение, потом лента',
    lead: 'Так это работает в Rootit. Выбери занятие и длительность. Таймер здесь ускорен, ждать всего несколько секунд.',
    label: 'Демо Rootit',
    reset: 'Начать заново',
    captions: {
      pick: 'Нажми на занятие.',
      length: 'Выбери длительность и запусти таймер.',
      timer: 'Отложи телефон. Здесь таймер ускорен.',
      done: 'Готово. Нажми «Завершить».',
      today: 'Новый баланс виден на «Сегодня».',
    },
    questions: {
      walk: 'Как долго ты хочешь гулять?',
      run: 'Как долго ты хочешь бегать?',
      workout: 'Как долго ты хочешь тренироваться?',
      stretch: 'Как долго ты хочешь делать растяжку?',
      'dog-walk': 'Как долго ты хочешь погулять с собакой?',
      cycling: 'Как долго ты хочешь покататься на велосипеде?',
      yoga: 'Как долго ты хочешь заниматься йогой?',
      swim: 'Как долго ты хочешь плавать?',
    },
  },
  week: {
    title: 'Первые 7 дней',
    lead: 'Шаги нарочно маленькие. Пропущенный день ничего не ломает, просто продолжай.',
    days: [
      ['День 1', 'Прогулка 10 минут, не заглядывая в телефон.'],
      ['День 2', '5 минут растяжки до того, как открыть ленту.'],
      ['День 3', 'Прогулка 15 минут по непривычной улице.'],
      ['День 4', 'Зарядка на 10 минут.'],
      ['День 5', 'Позвони другу и гуляй 20 минут, пока разговариваете.'],
      ['День 6', '30 минут чего-то нового: велосипед, бассейн или йога по видео.'],
      ['День 7', 'Повтори любимое занятие, теперь 30 минут.'],
    ],
    min: 'мин',
    total: 'Всего',
    growth: {
      title: 'Как растёт растение в Rootit',
      body: 'Растение растёт от всех минут, которые ты заработаешь за всё время. Пройди эту неделю с таймером и наберёшь 120 минут: этого хватит, чтобы семя стало ростком. Следующие стадии займут ещё не одну неделю.',
      stages: ['Семя', 'Росток', 'Рассада', 'Молодое растение', 'Цветущее растение'],
    },
  },
  feel: {
    title: 'Как почувствовать себя лучше в плохой день',
    body: [
      'Бывает, что даже прогулка кажется непосильной. Сделай её меньше. Постой минуту у открытого окна или дойди до конца улицы и обратно. В такие дни для начала подойдёт и [простая техника дыхания](/blog/stop-scrolling-start-breathing).',
      'Лучше становится не по прямой. Если две недели или дольше почти каждый день тоскливо или тревожно, поговори с врачом или психологом. Движение помогает вместе с настоящей помощью.',
    ],
  },
  sourcesTitle: 'Источники',
  sources: ['ВОЗ: физическая активность (на английском)', 'CDC: польза физической активности (на английском)'],
  faqTitle: 'Частые вопросы',
  faq: [
    [
      'Правда ли, что от прогулки становится лучше?',
      'Часто да. После одной тренировки тревога может на время стихнуть, а регулярное движение со временем поддерживает настроение.',
    ],
    [
      'Сколько нужно двигаться?',
      'ВОЗ советует взрослым не меньше 150 минут умеренной активности в неделю. Десять минут в день: хороший первый шаг.',
    ],
    [
      'Улучшает ли спорт концентрацию внимания?',
      'Регулярная активность помогает думать и учиться. Насколько это заметно, у всех по-разному, так что это одна из полезных привычек.',
    ],
    [
      'Как перестать листать и начать двигаться?',
      'Реши, что будешь делать, ещё до того, как возьмёшь телефон, начни с малого и сделай приложения чуть менее доступными.',
    ],
    [
      'Чем помогает Rootit?',
      'Ты выбираешь приложения для блокировки. Пока гуляешь или тренируешься, идёт таймер, и каждая полная минута даёт минуту в этих приложениях. Таймер полагается на твою честность.',
    ],
  ],
}

const cs: MovingArticle = {
  title: 'Přestaň scrollovat, začni se hýbat: jak ti procházky a cvičení pomůžou cítit se líp',
  description:
    'Jak přestat s doomscrollingem a začít se hýbat: jednoduché procházky a cvičení, po kterých se budeš cítit líp, rozcvička na 10 minut a plán na 7 dní.',
  readTime: '8 min čtení',
  progress: 'Kolik je přečteno',
  intro: [
    'Sednout si s telefonem na pět minut. O hodinu později tě bolí ramena, hlavu máš plnou a únava je ještě větší než předtím.',
    'Procházka nebo krátké cvičení je jedna z nejjednodušších cest ven. Nepotřebuješ posilovnu, speciální oblečení ani pevnou vůli. Dozvíš se, co ti pohyb dá, jak se začít hýbat už dnes a co dělat, když vyhrává gauč.',
  ],
  tocTitle: 'Co tu najdeš',
  toc: [
    'Proč tě scrollování unaví',
    'Přínosy',
    'Jak začít',
    'Jak se hýbat',
    'Rozcvička na 10 minut',
    'Méně scrollovat',
    'Vyzkoušej',
    'Plán na 7 dní',
  ],
  why: {
    title: 'Proč se po scrollování málokdy cítíš líp',
    body: [
      'Vypadá to jako odpočinek, ale tělo leží zkroucené na gauči a oči koukají do malé obrazovky. Feed během pár vteřin skočí od vtipu ke špatným zprávám a k cizí dovolené.',
      'Spousta lidí pak cítí prázdno a neklid. Pohyb je jiný druh pauzy: díváš se do dálky, dýcháš hlouběji a hlava má jeden jednoduchý úkol.',
    ],
  },
  benefits: {
    title: 'Jak ti procházky a cvičení pomůžou cítit se líp',
    lead: 'Něco poznáš ještě ten den. Zbytek se skládá týdny.',
    items: [
      [
        'Lepší nálada',
        'Jestli přemýšlíš, jak být šťastnější, tohle je dobrý začátek. Podle Světové zdravotnické organizace pravidelný pohyb zmírňuje příznaky deprese a úzkosti a podporuje duševní pohodu.',
      ],
      [
        'Čistší hlava a pozornost',
        'Pravidelný pohyb pomáhá s přemýšlením a učením. Procházka bez telefonu navíc cvičí, jak vydržet u jedné věci. Pozornost se ale nevrátí přes noc.',
      ],
      ['Méně úzkosti hned', 'Podle CDC může dospělým už po jednom středně náročném nebo náročnějším cvičení na chvíli ustoupit úzkost.'],
      ['Lepší spánek', 'Kdo se hýbe, obvykle líp spí. A večerní procházka místo feedu ti navíc dostane obrazovku od obličeje.'],
      [
        'Čas, který telefon nedostane',
        'Každá minuta na procházce nebo při cvičení je minuta mimo feed. Nasčítá se to rychleji, než čekáš.',
      ],
    ],
  },
  start: {
    title: 'Jak se začít hýbat ještě dnes',
    lead: 'První pokus udělej tak malý, že ti bude připadat skoro směšný.',
    steps: [
      ['Vyber jednu aktivitu', 'Tu, která ti vadí nejmíň. Procházka stačí. Tanec v kuchyni taky.'],
      ['Dej jí 10 minut', 'Deset minut se vejde před snídani, do oběda i po práci. Déle můžeš vždycky.'],
      ['Navaž ji na něco, co už děláš', 'Po ranní kávě procházka, po čištění zubů protažení. Starý zvyk ti připomene nový.'],
      ['Nachystej si věci předem', 'Večer dej boty ke dveřím nebo rozlož podložku.'],
      ['Telefon nech stranou', 'Doma nebo na dně batohu. Chceš hudbu? Pusť ji předem a obrazovku schovej.'],
      ['Všimni si, jak ti je potom', 'Jedna otázka: líp, stejně, nebo hůř? Kvůli tomu „líp“ se budeš chtít zítra vrátit.'],
    ],
    note: 'Pro zdraví doporučuje WHO dospělým aspoň 150 minut středně náročného pohybu týdně. To je asi 22 minut denně. Jestli máš k tomu daleko, každý kousek je dobrý začátek.',
  },
  ways: {
    title: 'Vyber si, jak se budeš hýbat',
    lead: 'Nejlepší cvičení je to, které si dáš i podruhé.',
    howLabel: 'Jak na to',
    items: [
      {
        title: 'Chůze',
        text: 'Nejsnazší začátek. Venčení psa se počítá taky.',
        how: [
          'Jdi 5 minut od domu a pak zpátky.',
          'Tak rychle, aby šlo mluvit, ale ne zpívat.',
          'Dívej se do dálky: stromy, střechy, nebe.',
        ],
      },
      {
        title: 'Cvičení a běh',
        text: 'Na dny, kdy máš v hlavě hluk a potřebuješ to ze sebe dostat.',
        how: ['2 minuty rozcvičky.', '1 minuta klusu a 2 minuty chůze, 5krát.', 'Nebo rozcvička na 10 minut níže.'],
      },
      {
        title: 'Jóga a protažení',
        text: 'Na ztuhlý krk, unavené večery a dny bez energie.',
        how: ['10krát zakruž rameny.', 'Vytáhni se nahoru a pak se předkloň s uvolněnými koleny.', 'V každé poloze 5 pomalých nádechů.'],
      },
      {
        title: 'Kolo a plavání',
        text: 'Když chceš čerstvý vzduch, vodu nebo jiný výhled.',
        how: ['Naplánuj krátký okruh, který znáš.', 'Prvních 5 minut zvolna.', 'Večer si sbal tašku nebo zkontroluj pneumatiky.'],
      },
    ],
  },
  routine: {
    title: 'Rozcvička na 10 minut doma',
    lead: 'Bez náčiní. Jeď svým tempem a odpočiň si, kdykoli potřebuješ.',
    rows: [
      ['2 min', 'Pochod na místě', 'Zvedej kolena a máchej rukama.'],
      ['2 min', 'Dřepy', 'Sedej dozadu jako na židli a zase vstaň.'],
      ['2 min', 'Kliky o zeď', 'Dlaně na zdi, tělo rovně, krč lokty.'],
      ['2 min', 'Výpady vzad', 'Nohy střídej. Když se kymácíš, chyť se židle.'],
      ['2 min', 'Protažení a dech', 'Vytáhni se, předkloň se a zpomal dech.'],
    ],
    note: 'Když něco bolí, přestaň. Pokud máš zdravotní potíže, zeptej se lékaře, co je pro tebe bezpečné.',
  },
  scrolling: {
    title: 'Jak přestat s doomscrollingem aspoň na chvíli pohybu',
    body: ['Nejtěžších je prvních deset vteřin, kdy palec už sám ví, kam klepnout. Usnadni si je ještě předtím, než přijdou.'],
    tips: [
      'Nabíjej telefon mimo místnost, kde spíš.',
      'Aplikace, ve kterých ti mizí čas, přesuň z plochy.',
      'Řekni si pravidlo nahlas: nejdřív pohyb, potom scrollování.',
      'Nech pravidlo hlídat aplikaci. Rootit zamkne vybrané aplikace, dokud si nevyděláš čas.',
    ],
    link: 'Další způsoby, jak přestat s doomscrollingem',
  },
  demo: {
    title: 'Vyzkoušej: nejdřív pohyb, potom feed',
    lead: 'Takhle to funguje v Rootitu. Vyber aktivitu a délku. Časovač je tady zrychlený, takže počkáš jen pár vteřin.',
    label: 'Ukázka Rootitu',
    reset: 'Začít znovu',
    captions: {
      pick: 'Klepni na aktivitu.',
      length: 'Zvol délku a spusť časovač.',
      timer: 'Odlož telefon. Časovač je tady zrychlený.',
      done: 'Hotovo. Klepni na Dokončit.',
      today: 'Nový zůstatek uvidíš na Dnes.',
    },
    questions: {
      walk: 'Jak dlouho chceš chodit na procházky?',
      run: 'Jak dlouho chceš běhat?',
      workout: 'Jak dlouho chceš trénovat?',
      stretch: 'Jak dlouho se chceš protahovat?',
      'dog-walk': 'Jak dlouho chceš venčit psa?',
      cycling: 'Jak dlouho chceš jezdit na kole?',
      yoga: 'Jak dlouho chceš cvičit jógu?',
      swim: 'Jak dlouho chceš plavat?',
    },
  },
  week: {
    title: 'Tvých prvních 7 dní',
    lead: 'Kroky jsou schválně malé. Když den vynecháš, pokračuj dalším.',
    days: [
      ['Den 1', '10 minut chůze bez koukání do telefonu.'],
      ['Den 2', '5 minut protažení, než otevřeš feed.'],
      ['Den 3', '15 minut chůze ulicí, kudy obvykle nechodíš.'],
      ['Den 4', 'Rozcvička na 10 minut.'],
      ['Den 5', 'Zavolej kamarádovi a 20 minut při tom choď.'],
      ['Den 6', '30 minut něčeho nového: kolo, bazén nebo jóga podle videa.'],
      ['Den 7', 'Zopakuj, co tě bavilo nejvíc, tentokrát 30 minut.'],
    ],
    min: 'min',
    total: 'Celkem',
    growth: {
      title: 'Jak roste rostlinka v Rootitu',
      body: 'Rostlinka roste ze všech minut, které si kdy vyděláš. Projdi tenhle týden s časovačem a nasbíráš 120 minut. To stačí, aby ze semínka byl výhonek. Další fáze zaberou další týdny.',
      stages: ['Semínko', 'Výhonek', 'Sazenice', 'Mladá rostlina', 'Kvetoucí rostlina'],
    },
  },
  feel: {
    title: 'Jak se cítit líp, když je špatný den',
    body: [
      'Někdy zní i procházka jako moc. Udělej ji menší. Postůj minutu u otevřeného okna nebo dojdi na konec ulice a zpátky. V takové dny je dobrým začátkem i [jednoduché dýchání](/blog/stop-scrolling-start-breathing).',
      'Líp se nedělá po přímce. Jestli je ti dva týdny nebo déle skoro každý den smutno nebo úzko, promluv si s lékařem nebo terapeutem. Pohyb pomáhá spolu s opravdovou péčí.',
    ],
  },
  sourcesTitle: 'Zdroje',
  sources: ['WHO: pohybová aktivita (anglicky)', 'CDC: přínosy pohybu (anglicky)'],
  faqTitle: 'Časté otázky',
  faq: [
    [
      'Opravdu se po procházce cítíš líp?',
      'Často ano. Po jednom cvičení může na chvíli ustoupit úzkost a pravidelný pohyb časem podporuje náladu.',
    ],
    [
      'Kolik pohybu potřebuju?',
      'WHO doporučuje dospělým aspoň 150 minut středně náročného pohybu týdně. Deset minut denně je dobrý první krok.',
    ],
    [
      'Zlepší cvičení pozornost?',
      'Pravidelný pohyb pomáhá s přemýšlením a učením. Jak moc to poznáš, se u lidí liší, takže ho ber jako jeden z užitečných návyků.',
    ],
    [
      'Jak přestat scrollovat a začít se hýbat?',
      'Rozhodni se, co budeš dělat, ještě než vezmeš telefon do ruky, začni v malém a aplikace si trochu znepřístupni.',
    ],
    [
      'S čím mi pomůže Rootit?',
      'Vybereš aplikace, které se mají zamknout. Při chůzi nebo cvičení běží časovač a každá celá minuta vydělá minutu v těchto aplikacích. Časovač spoléhá na tvou poctivost.',
    ],
  ],
}

export const MOVING: Record<Locale, MovingArticle> = { en, ru, cs }
