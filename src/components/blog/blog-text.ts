import type { Locale } from '#/paraglide/runtime'
import type { ArticlePath, Situation } from './articles'

// The page /blog in every language. English is the source.
// It introduces the blog and nothing else: "how to stop doomscrolling" belongs to that article, so the title and description here leave it out.

type BlogText = {
  title: string
  metaTitle: string
  description: string
  intro: string
  situations: Record<Situation, string>
  /** One sentence per article: what the reader gets. */
  gets: Record<ArticlePath, string>
  /** [words](/path) becomes a link. */
  more: string
}

const en: BlogText = {
  title: 'The Rootit blog',
  metaTitle: 'Rootit blog: what to do instead of scrolling',
  description:
    'Short guides from the Rootit app for the moments your phone usually wins: in bed, at work or with a few minutes to spare. Pick one and try it today.',
  intro:
    'Every guide here begins with a moment when the phone usually wins, and gives you one thing to do instead. Find your moment below. You can try most of it tonight, with or without our app.',
  situations: { start: 'Start here', bed: 'In bed', work: 'At work', minutes: 'When you have a few minutes' },
  gets: {
    '/blog/how-to-stop-doomscrolling': 'Five changes you can make tonight, seven things to do instead, and a first week that stays small.',
    '/blog/how-to-stop-scrolling-at-night': 'Steps that count back from the time you want to sleep, and why you scroll when you are tired.',
    '/blog/stop-scrolling-start-reading': 'A one page plan for picking up a book in the moments you now reach for your phone.',
    '/blog/how-to-focus-and-stop-scrolling': 'One focus session, step by step, and four iPhone settings that keep it quiet.',
    '/blog/stop-scrolling-start-breathing': 'Breathing where you simply count to five, and a break planned minute by minute.',
    '/blog/stop-scrolling-start-moving': 'Exercises you can do at home, four ways to move, and a 7 day plan that starts easy.',
  },
  more: 'New to Rootit? See [how earning screen time works](/earn-screen-time).',
}

const ru: BlogText = {
  title: 'Блог Rootit',
  metaTitle: 'Блог Rootit: чем заняться вместо ленты',
  description:
    'Короткие статьи от Rootit для моментов, когда обычно побеждает телефон: в кровати, за работой или в свободные пять минут. Выбери одну и попробуй.',
  intro:
    'Каждая статья начинается с момента, когда обычно побеждает телефон, и предлагает одно занятие взамен. Найди ниже свой момент. Почти всё можно попробовать уже сегодня вечером, с нашим приложением или без него.',
  situations: { start: 'Начни отсюда', bed: 'В кровати', work: 'За работой', minutes: 'Когда есть пара минут' },
  gets: {
    '/blog/how-to-stop-doomscrolling': 'Пять перемен на сегодняшний вечер, семь занятий вместо ленты и первая неделя без подвигов.',
    '/blog/how-to-stop-scrolling-at-night':
      'Шаги, которые отсчитываются от времени, когда хочешь уснуть, и почему так тянет листать, когда нет сил.',
    '/blog/stop-scrolling-start-reading': 'План на одну страницу: как брать книгу в те моменты, когда рука тянется к телефону.',
    '/blog/how-to-focus-and-stop-scrolling': 'Один подход к работе шаг за шагом и четыре настройки iPhone, чтобы ничего не отвлекало.',
    '/blog/stop-scrolling-start-breathing': 'Простая техника, где считаешь до пяти, и пауза, расписанная по минутам.',
    '/blog/stop-scrolling-start-moving': 'Упражнения для дома, четыре способа двигаться и план на 7 дней с лёгким началом.',
  },
  more: 'Впервые слышишь о Rootit? Вот [как зарабатывать экранное время](/earn-screen-time).',
}

const cs: BlogText = {
  title: 'Blog Rootitu',
  metaTitle: 'Blog Rootitu: co dělat místo scrollování',
  description:
    'Krátké články od Rootitu pro chvíle, kdy obvykle vyhraje telefon: v posteli, v práci nebo když máš pár minut. Vyber si jeden a zkus ho ještě dnes.',
  intro:
    'Každý článek začíná chvílí, kdy obvykle vyhraje telefon, a nabídne ti jednu věc, kterou můžeš dělat místo něj. Najdi si níž tu svou. Skoro všechno jde zkusit ještě dnes večer, s naší aplikací i bez ní.',
  situations: { start: 'Začni tady', bed: 'V posteli', work: 'V práci', minutes: 'Když máš pár minut' },
  gets: {
    '/blog/how-to-stop-doomscrolling':
      'Pět změn na dnešní večer, sedm nápadů, co dělat místo scrollování, a první týden, který se dá zvládnout.',
    '/blog/how-to-stop-scrolling-at-night':
      'Kroky odpočítané od chvíle, kdy chceš spát, a proč tě to ke scrollování táhne, i když padáš únavou.',
    '/blog/stop-scrolling-start-reading': 'Plán na jednu stránku: jak sáhnout po knize ve chvílích, kdy teď saháš po telefonu.',
    '/blog/how-to-focus-and-stop-scrolling': 'Jeden blok soustředění krok za krokem a čtyři nastavení iPhonu, díky kterým bude klid.',
    '/blog/stop-scrolling-start-breathing': 'Dýchání, při kterém jen počítáš do pěti, a pauza rozepsaná po minutách.',
    '/blog/stop-scrolling-start-moving': 'Cviky na doma, čtyři způsoby, jak se hýbat, a plán na 7 dní, který začíná zlehka.',
  },
  more: 'Rootit ještě neznáš? Podívej se, [jak si čas u obrazovky vydělat](/earn-screen-time).',
}

export const BLOG: Record<Locale, BlogText> = { en, ru, cs }
