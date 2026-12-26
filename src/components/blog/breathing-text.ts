import type { Locale } from '#/paraglide/runtime'
import type { DemoText } from './earn-demo'

// The article "still scrolling? take a breath" in every language of the site. English is the source.
// The counting technique is the NHS one, the sigh from the Stanford page, both linked at the end.
// Keep every claim no stronger than those, and give no medical advice.

export type BreathingArticle = {
  title: string
  metaTitle: string
  description: string
  progress: string
  /** Unit after the number of minutes it takes to read. */
  readTime: string
  banner: { lead: string; in: string; out: string; play: string; pause: string }
  intro: string[]
  why: { title: string; body: string[] }
  /** Steps in order: get comfortable, breathe in, breathe out, repeat. */
  how: { title: string; lead: string; steps: [string, string][]; note: string }
  /** Steps in order: the first breath in, the second sip, the long breath out. */
  sigh: { title: string; lead: string; steps: [string, string][]; after: string }
  /** One row for each of the five minutes: when, what, and how. */
  plan: { title: string; lead: string; steps: [string, string, string][]; note: string }
  tagline: [string, string]
  /** Cards in order: waking up, queue, work break, after a hard message, evening, bed. */
  moments: { title: string; lead: string; instead: string; items: [string, string][] }
  demo: DemoText & { title: string; lead: string }
  faqTitle: string
  faq: [string, string][]
  sourcesTitle: string
  sources: [string, string]
  disclaimer: string
  moreTitle: string
}

const en: BreathingArticle = {
  title: 'Still scrolling? Take a breath',
  metaTitle: 'How to stop scrolling: 5 minute breathing technique',
  description:
    'How to stop obsessively scrolling with a pause you can take anywhere: a simple breathing technique, a 5 minute breathwork plan and ways to replace doomscrolling.',
  progress: 'Reading progress',
  readTime: 'min read',
  banner: {
    lead: 'Before you open the feed again, take a breath. Follow the circle.',
    in: 'Breathe in',
    out: 'Breathe out',
    play: 'Play the breathing circle',
    pause: 'Pause the breathing circle',
  },
  intro: [
    'You finished scrolling a minute ago, and your thumb is already opening the same app again. Nothing new is in there. You know that, and you look anyway.',
    'This guide gives you something small to do in that moment. You will learn how to breathe with a simple count, try a second breathing technique and put five minutes together into a break with a clear end.',
  ],
  why: {
    title: 'Why it is so hard to put the phone down',
    body: [
      'A feed has no last page, so it never tells you that you are done. Picking up the phone can also turn into a reflex: a quiet second arrives and your hand fills it.',
      'A breath will not delete the habit. It gives you a short gap between wanting to scroll and doing it, and in that gap you can choose. It needs no app, no equipment and no special room. It is one of several [ways to stop doomscrolling](/blog/how-to-stop-doomscrolling).',
    ],
  },
  how: {
    title: 'How to breathe: count to five',
    lead: 'This breathing technique follows the one the UK National Health Service (NHS) describes. You can do it sitting, standing or lying down.',
    steps: [
      ['Get comfortable', 'Loosen any clothes that make it harder to breathe. If you sit or stand, put both feet flat on the floor.'],
      ['Breathe in', 'Through your nose, gently, letting the breath go as low into your belly as feels easy. Count to five.'],
      ['Breathe out', 'Through your mouth, without pushing. Count to five again.'],
      ['Repeat', 'Keep going for about five minutes. The circle at the top of this page moves at the same pace.'],
    ],
    note: 'Cannot reach five? The NHS says you may not at first. Count to three or four and let it be.',
  },
  sigh: {
    title: 'Another one to try: the cyclic sigh',
    lead: 'Researchers at Stanford tested this one. The breath out is the long part.',
    steps: [
      ['Breathe in', 'Through your nose, until your lungs feel comfortably full.'],
      ['Sip a bit more', 'Take a second, deeper sip of air.'],
      ['Let it all go', 'Very slowly, through your mouth, until the air is gone.'],
    ],
    after:
      'Even one or two of these can be your pause before you unlock the phone. In the Stanford study, people kept going for five minutes.',
  },
  plan: {
    title: 'A 5 minute breathwork break, minute by minute',
    lead: 'This is one way to fill the time. Change anything that does not suit you.',
    steps: [
      ['Minute 1', 'Put the phone away', 'Set a timer and turn the screen face down. Sit however you like.'],
      ['Minute 2', 'Find the count', 'In for five, out for five, or whatever number feels easy.'],
      ['Minute 3', 'Notice the wandering', 'You will think about messages. That is normal. Go back to counting.'],
      ['Minute 4', 'Soften', 'Let your shoulders drop and unclench your jaw. Keep the breath gentle.'],
      ['Minute 5', 'Choose what is next', 'Before you stand up, name one thing you will do now that is not the feed.'],
    ],
    note: 'Short on time? One minute counts too. A short pause that happens is worth more than a long one you keep postponing.',
  },
  tagline: ['The feed can wait.', 'Take a breath first, then decide.'],
  moments: {
    title: 'How to stop obsessively scrolling: pick your moments',
    lead: 'It helps to decide ahead of time when you will breathe. Choose one or two of these. If you would rather move, try [a short walk or workout](/blog/stop-scrolling-start-moving). For the end of the day there is [a 30 minute wind down routine](/blog/how-to-stop-scrolling-at-night).',
    instead: 'Try',
    items: [
      ['You wake up and reach for the phone', 'Three slow breaths before your feet touch the floor.'],
      ['You are waiting in a queue', 'Count your breaths until it is your turn.'],
      ['You take a break from work', 'A few minutes by the window, phone on the desk.'],
      ['A message annoys you', 'One long breath out before you type anything.'],
      ['You open the app you just closed', 'One cyclic sigh, then ask what you came for.'],
      ['You scroll in bed', 'Put the phone outside the room and breathe in the dark.'],
    ],
  },
  demo: {
    title: 'Try it: take a breath and earn time',
    lead: 'In Rootit, the apps you pick stay locked until you earn time. Choose Mind or Rest, pick Breathe or another activity and start the timer. In this demo it runs faster.',
    label: 'Rootit demo',
    reset: 'Start again',
    captions: {
      pick: 'Pick Breathe, or try Rest.',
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
      'wind-down': 'How long would you like to wind down?',
      nap: 'How long would you like to nap?',
      tidy: 'How long would you like to tidy up?',
      meal: 'How long would you like to eat phone-free?',
      cooking: 'How long would you like to cook?',
      family: 'How long would you like to spend with family?',
      call: 'How long would you like to talk with a friend?',
    },
  },
  faqTitle: 'Questions people ask about breathing and scrolling',
  faq: [
    [
      'Can breathing replace doomscrolling?',
      'It can take its place for a few minutes. Breathing is easy to start anywhere and it ends when you say so. Afterwards you might want a walk, a book or a call to a friend.',
    ],
    ['How long should a breathing break be?', 'Start with one minute. The NHS technique and the Stanford study both use about five.'],
    [
      'What if I feel dizzy?',
      'Stop the exercise and breathe the way you normally do. If you have a health condition that affects your breathing, ask a professional before trying breathing exercises.',
    ],
    [
      'Does Rootit guide my breathing?',
      'No. Rootit runs a timer while you breathe on your own, and it does not check what you do. Each full minute earns one minute of app time.',
    ],
    [
      'Can I do a 5 minute session in Rootit?',
      'Yes. Turn the dial to 5 before you start the timer. A Breathe timer can be up to 15 minutes, with up to 30 minutes a day.',
    ],
  ],
  sourcesTitle: 'Sources',
  sources: ['NHS: breathing exercises for stress', 'Stanford Medicine: cyclic sighing can help breathe away anxiety (2023)'],
  disclaimer: 'This article is general information, not medical advice. Keep your breathing comfortable and stop if you feel unwell.',
  moreTitle: 'Keep reading',
}

const ru: BreathingArticle = {
  title: 'Всё ещё листаешь? Сделай вдох',
  metaTitle: 'Как перестать листать ленту: дыхание за 5 минут',
  description:
    'Как перестать навязчиво листать ленту: простая техника дыхания, план дыхательной практики на 5 минут и способы заменить думскроллинг.',
  progress: 'Сколько прочитано',
  readTime: 'мин чтения',
  banner: {
    lead: 'Прежде чем снова открыть ленту, сделай вдох. Следи за кругом.',
    in: 'Вдох',
    out: 'Выдох',
    play: 'Запустить дыхательный круг',
    pause: 'Остановить дыхательный круг',
  },
  intro: [
    'Минуту назад лента была закрыта, а палец уже снова открывает то же приложение. Нового там ничего нет. Ты это знаешь и всё равно смотришь.',
    'Здесь есть небольшое дело на такой момент. Ты узнаешь, как дышать на простой счёт, попробуешь вторую технику дыхания и соберёшь пять минут в перерыв с понятным концом.',
  ],
  why: {
    title: 'Почему так трудно отложить телефон',
    body: [
      'У ленты нет последней страницы, и она никогда не говорит, что на сегодня всё. А рука может тянуться к телефону по привычке: выдалась тихая секунда, и пальцы уже её заполняют.',
      'Один вдох привычку не сотрёт. Зато между желанием полистать и самим листанием появляется короткая пауза, в которой можно выбрать. Для неё не нужны ни приложение, ни инвентарь, ни отдельная комната. Это один из [способов перестать думскроллить](/blog/how-to-stop-doomscrolling).',
    ],
  },
  how: {
    title: 'Как дышать: считаем до пяти',
    lead: 'Эта техника дыхания повторяет ту, что описывает Национальная служба здравоохранения Великобритании (NHS). Дышать можно сидя, стоя или лёжа.',
    steps: [
      [
        'Устройся удобно',
        'Если одежда мешает дышать, расстегни или ослабь её. Сидя или стоя, поставь ступни на пол так, чтобы они опирались целиком.',
      ],
      ['Вдох', 'Мягко через нос, так глубоко в живот, как получается без усилия. Считай до пяти.'],
      ['Выдох', 'Через рот, не выталкивая воздух. Снова считай до пяти.'],
      ['Повтори', 'Продолжай около пяти минут. Круг наверху страницы движется в том же темпе.'],
    ],
    note: 'До пяти не выходит? NHS пишет, что сначала так бывает. Считай до трёх или четырёх, этого хватит.',
  },
  sigh: {
    title: 'Ещё один вариант: циклический вздох',
    lead: 'Эту технику проверяли в Стэнфорде. Самая длинная часть здесь выдох.',
    steps: [
      ['Вдохни', 'Через нос, пока в лёгких не станет приятно полно.'],
      ['Добери ещё', 'Сделай второй вдох поглубже, совсем небольшой.'],
      ['Отпусти всё', 'Очень медленно выдыхай через рот, пока воздух не выйдет.'],
    ],
    after:
      'Даже один или два таких вздоха могут стать паузой перед тем, как разблокировать телефон. В стэнфордском исследовании так дышали пять минут.',
  },
  plan: {
    title: 'Дыхательная практика на 5 минут',
    lead: 'Это один из способов заполнить время. Меняй всё, что тебе не подходит.',
    steps: [
      ['Минута 1', 'Убери телефон', 'Поставь таймер и положи телефон экраном вниз. Сядь как удобно.'],
      ['Минута 2', 'Найди свой счёт', 'Пять на вдох, пять на выдох или столько, сколько даётся легко.'],
      ['Минута 3', 'Заметь, что мысли убежали', 'Вспомнятся сообщения. Это нормально. Вернись к счёту.'],
      ['Минута 4', 'Расслабься', 'Опусти плечи и разожми челюсть. Дыши всё так же мягко.'],
      ['Минута 5', 'Выбери, что дальше', 'Прежде чем встать, назови одно дело, которым займёшься вместо ленты.'],
    ],
    note: 'Мало времени? Минута тоже считается. Короткая пауза, которая случилась, полезнее длинной, которую всё время откладываешь.',
  },
  tagline: ['Лента подождёт.', 'Сначала вдох, потом решение.'],
  moments: {
    title: 'Как перестать навязчиво листать: выбери моменты',
    lead: 'Проще, когда заранее решено, в какой момент дышать. Выбери один или два. Если хочется подвигаться, попробуй [короткую прогулку или зарядку](/blog/stop-scrolling-start-moving). А для конца дня есть [вечерний ритуал на 30 минут](/blog/how-to-stop-scrolling-at-night).',
    instead: 'Попробуй',
    items: [
      ['Глаза открылись, а рука уже ищет телефон', 'Три медленных вдоха до того, как ноги коснутся пола.'],
      ['Стоишь в очереди', 'Считай вдохи, пока не подойдёт твоя очередь.'],
      ['Делаешь перерыв в работе', 'Пара минут у окна, телефон остаётся на столе.'],
      ['Сообщение злит', 'Один долгий выдох, прежде чем что-то печатать.'],
      ['Открываешь только что закрытое приложение', 'Один циклический вздох и вопрос себе: зачем я здесь?'],
      ['Листаешь в кровати', 'Оставь телефон за дверью и подыши в темноте.'],
    ],
  },
  demo: {
    title: 'Попробуй: сделай вдох и заработай время',
    lead: 'В Rootit выбранные приложения заблокированы, пока ты не заработаешь время. Открой «Разум» или «Отдых», выбери «Дыхание» или другое занятие и запусти таймер. В этом демо он идёт быстрее.',
    label: 'Демо Rootit',
    reset: 'Начать заново',
    captions: {
      pick: 'Выбери «Дыхание» или загляни в «Отдых».',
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
      'wind-down': 'Как долго ты хочешь расслабляться?',
      nap: 'Как долго ты хочешь поспать днём?',
      tidy: 'Как долго ты хочешь убираться?',
      meal: 'Как долго ты хочешь есть без телефона?',
      cooking: 'Как долго ты хочешь готовить?',
      family: 'Как долго ты хочешь провести с семьёй?',
      call: 'Как долго ты хочешь поговорить с другом?',
    },
  },
  faqTitle: 'Частые вопросы о дыхании и ленте',
  faq: [
    [
      'Может ли дыхание заменить думскроллинг?',
      'На несколько минут может. Начать дышать можно где угодно, и заканчивается это тогда, когда решаешь ты. Потом, возможно, захочется прогуляться, почитать или позвонить другу.',
    ],
    ['Сколько должен длиться дыхательный перерыв?', 'Начни с одной минуты. В технике NHS и в стэнфордском исследовании это около пяти.'],
    [
      'Что делать, если кружится голова?',
      'Прекрати упражнение и дыши как обычно. Если у тебя есть проблемы со здоровьем, влияющие на дыхание, сначала посоветуйся со специалистом.',
    ],
    [
      'Rootit подсказывает, как дышать?',
      'Нет. Rootit запускает таймер, а дышишь ты без подсказок, и приложение это не проверяет. Каждая полная минута даёт минуту в приложениях.',
    ],
    [
      'Можно ли в Rootit сделать практику на 5 минут?',
      'Да. Перед запуском таймера поверни диск на 5. Один таймер «Дыхание» длится не больше 15 минут, а за день набирается не больше 30.',
    ],
  ],
  sourcesTitle: 'Источники',
  sources: [
    'NHS: дыхательные упражнения при стрессе (на английском)',
    'Stanford Medicine: циклический вздох и тревога, 2023 (на английском)',
  ],
  disclaimer:
    'Эта статья даёт общую информацию и не является медицинской рекомендацией. Дыши комфортно и остановись, если станет нехорошо.',
  moreTitle: 'Читать дальше',
}

const cs: BreathingArticle = {
  title: 'Pořád scrolluješ? Nadechni se',
  metaTitle: 'Jak přestat scrollovat: 5 minut dechového cvičení',
  description:
    'Jak přestat nutkavě scrollovat: jednoduchá dechová technika, plán dechového cvičení na 5 minut a způsoby, jak nahradit doomscrolling.',
  progress: 'Kolik máš přečteno',
  readTime: 'min čtení',
  banner: {
    lead: 'Než znovu otevřeš feed, nadechni se. Sleduj kruh.',
    in: 'Nádech',
    out: 'Výdech',
    play: 'Spustit dechový kruh',
    pause: 'Zastavit dechový kruh',
  },
  intro: [
    'Sotva aplikaci zavřeš, palec už ji otevírá znovu. Nic nového tam není. Víš to, a stejně se podíváš.',
    'Tady najdeš něco malého, co se dá v takové chvíli udělat. Dozvíš se, jak dýchat na jednoduché počítání, vyzkoušíš druhou dechovou techniku a z pěti minut si poskládáš přestávku s jasným koncem.',
  ],
  why: {
    title: 'Proč je tak těžké telefon odložit',
    body: [
      'Feed nemá poslední stránku, takže ti nikdy neřekne, že už je hotovo. Sahání po telefonu se navíc může stát reflexem: stačí chvilka klidu a mobil máš v ruce.',
      'Jeden nádech ten zvyk nesmaže. Mezi chutí scrollovat a samotným scrollováním ale vznikne krátká mezera, ve které si můžeš vybrat. Nepotřebuješ k ní aplikaci, vybavení ani zvláštní místnost. Je to jeden ze [způsobů, jak přestat s doomscrollingem](/blog/how-to-stop-doomscrolling).',
    ],
  },
  how: {
    title: 'Jak dýchat: počítej do pěti',
    lead: 'Tahle dechová technika vychází z té, kterou popisuje britská Národní zdravotní služba (NHS). Můžeš u ní sedět, stát nebo ležet.',
    steps: [
      ['Udělej si pohodlí', 'Pokud ti oblečení brání volně dýchat, povol ho. Vsedě i vestoje měj obě chodidla celou plochou na zemi.'],
      ['Nádech', 'Nosem a zlehka, tak hluboko do břicha, jak to jde bez námahy. Počítej do pěti.'],
      ['Výdech', 'Pusou a bez tlačení. Zase počítej do pěti.'],
      ['Opakuj', 'Pokračuj asi pět minut. Kruh nahoře na stránce se hýbe stejným tempem.'],
    ],
    note: 'Do pěti to nejde? NHS uvádí, že zpočátku to tak může být. Počítej do tří nebo do čtyř a je to v pořádku.',
  },
  sigh: {
    title: 'Další možnost: cyklický povzdech',
    lead: 'Tuhle techniku zkoušeli vědci na Stanfordu. Nejdelší je na ní výdech.',
    steps: [
      ['Nadechni se', 'Nosem, dokud nemáš plíce příjemně plné.'],
      ['Přidej ještě doušek', 'Udělej druhý, hlubší doušek vzduchu.'],
      ['Všechno pusť', 'Hodně pomalu vydechuj pusou, dokud vzduch nedojde.'],
    ],
    after:
      'I jeden nebo dva takové povzdechy můžou být pauzou před odemknutím telefonu. Ve studii ze Stanfordu takhle lidé dýchali pět minut.',
  },
  plan: {
    title: 'Dechové cvičení na 5 minut, krok za krokem',
    lead: 'Tohle je jeden ze způsobů, jak ten čas vyplnit. Co ti nesedí, změň.',
    steps: [
      ['1. minuta', 'Odlož telefon', 'Nastav časovač a polož telefon displejem dolů. Sedni si, jak je ti příjemně.'],
      ['2. minuta', 'Najdi si počítání', 'Pět na nádech, pět na výdech, nebo kolik jde zlehka.'],
      ['3. minuta', 'Všimni si, že myšlenky utekly', 'Vzpomeneš si na zprávy. To je normální. Vrať se k počítání.'],
      ['4. minuta', 'Povol', 'Spusť ramena a uvolni čelist. Dýchej dál zlehka.'],
      ['5. minuta', 'Vyber, co dál', 'Než vstaneš, pojmenuj jednu věc, kterou teď uděláš místo feedu.'],
    ],
    note: 'Nemáš čas? I minuta se počítá. Krátká pauza, která proběhne, poslouží lépe než dlouhá, kterou pořád odkládáš.',
  },
  tagline: ['Feed počká.', 'Nejdřív se nadechni, pak se rozhodni.'],
  moments: {
    title: 'Jak přestat nutkavě scrollovat: vyber si chvíle',
    lead: 'Pomáhá rozhodnout se předem, kdy se budeš věnovat dechu. Vyber si jednu nebo dvě chvíle. Jestli se chceš radši hýbat, zkus [krátkou procházku nebo cvičení](/blog/stop-scrolling-start-moving). Na konec dne je tu [večerní rutina na 30 minut](/blog/how-to-stop-scrolling-at-night).',
    instead: 'Zkus',
    items: [
      ['Probudíš se a saháš po telefonu', 'Tři pomalé nádechy, než se nohy dotknou podlahy.'],
      ['Stojíš ve frontě', 'Počítej nádechy, dokud na tebe nepřijde řada.'],
      ['Dáváš si pauzu od práce', 'Pár minut u okna, telefon zůstane na stole.'],
      ['Nějaká zpráva tě naštve', 'Jeden dlouhý výdech, než začneš cokoli psát.'],
      ['Otevíráš aplikaci, kterou máš chvíli zavřenou', 'Jeden cyklický povzdech a otázka, co tam vlastně chceš.'],
      ['Scrolluješ v posteli', 'Nech telefon za dveřmi a dýchej potmě.'],
    ],
  },
  demo: {
    title: 'Vyzkoušej: nadechni se a vydělej si čas',
    lead: 'V Rootitu zůstanou vybrané aplikace zamčené, dokud si nevyděláš čas. Otevři Mysl nebo Odpočinek, vyber Dýchání nebo jinou aktivitu a spusť časovač. V této ukázce běží rychleji.',
    label: 'Ukázka Rootitu',
    reset: 'Začít znovu',
    captions: {
      pick: 'Vyber Dýchání, nebo zkus Odpočinek.',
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
      'wind-down': 'Jak dlouho se chceš zklidňovat?',
      nap: 'Jak dlouho si chceš dát šlofíka?',
      tidy: 'Jak dlouho chceš uklízet?',
      meal: 'Jak dlouho chceš jíst bez telefonu?',
      cooking: 'Jak dlouho chceš vařit?',
      family: 'Jak dlouho chceš strávit s rodinou?',
      call: 'Jak dlouho si chceš povídat s přítelem?',
    },
  },
  faqTitle: 'Časté otázky o dýchání a scrollování',
  faq: [
    [
      'Může dýchání nahradit doomscrolling?',
      'Na pár minut ano. Začít se dá kdekoli a skončí to, kdy rozhodneš. Potom tě třeba bude lákat procházka, knížka nebo telefonát s kamarádem.',
    ],
    ['Jak dlouhá má být dechová přestávka?', 'Začni jednou minutou. Technika od NHS i studie ze Stanfordu pracují zhruba s pěti.'],
    [
      'Co když se mi zatočí hlava?',
      'Přestaň cvičit a dýchej jako obvykle. Pokud máš zdravotní potíže, které ovlivňují dýchání, poraď se před cvičením s odborníkem.',
    ],
    [
      'Vede mě Rootit při dýchání?',
      'Ne. Rootit spustí časovač, dýcháš už bez nápovědy a aplikace nic nekontroluje. Každá celá minuta vydělá minutu v aplikacích.',
    ],
    [
      'Jde v Rootitu cvičit 5 minut?',
      'Ano. Před spuštěním časovače otoč kolečko na 5. Jeden časovač Dýchání může mít nejvýš 15 minut a za den se jich vejde nejvýš 30.',
    ],
  ],
  sourcesTitle: 'Zdroje',
  sources: ['NHS: dechová cvičení při stresu (anglicky)', 'Stanford Medicine: cyklický povzdech a úzkost, 2023 (anglicky)'],
  disclaimer:
    'Tento článek nabízí obecné informace, nejde o lékařské doporučení. Dýchej tak, aby ti to bylo příjemné, a přestaň, když se necítíš dobře.',
  moreTitle: 'Čti dál',
}

export const BREATHING: Record<Locale, BreathingArticle> = { en, ru, cs }
