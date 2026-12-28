import { ArrowRightIcon } from '@phosphor-icons/react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Footer } from '#/components/site/footer'
import { Garden } from '#/components/site/garden'
import { HeroVisual } from '#/components/site/hero-visual'
import { Nav } from '#/components/site/nav'
import { QrCode } from '#/components/site/qr-code'
import { Reveal } from '#/components/site/reveal'
import { RollingHeadline } from '#/components/site/rolling-headline'
import { Shop } from '#/components/site/shop'
import { StoreButton } from '#/components/site/store-button'
import { Tagline } from '#/components/site/tagline'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#/components/ui/accordion'
import { pageHead } from '#/lib/head'
import { useLocale } from '#/lib/locale'
import { homeSchema } from '#/lib/schema'
import { SITE } from '#/lib/site'
import { m } from '#/paraglide/messages'

const faq = () =>
  [
    [m.q1(), m.a1()],
    [m.q11(), m.a11()],
    [m.q2(), m.a2()],
    [m.q12(), m.a12()],
    [m.q3(), m.a3()],
    [m.q4(), m.a4()],
    [m.q5(), m.a5()],
    [m.q13(), m.a13()],
    [m.q6(), m.a6()],
    [m.q10(), m.a10()],
    [m.q7(), m.a7()],
    [m.q8(), m.a8()],
    [m.q9(), m.a9()],
  ] as const

export const Route = createFileRoute('/')({
  head: () => ({
    ...pageHead('/'),
    scripts: homeSchema(faq()),
  }),
  component: Home,
})

const title = 'heading-3 mx-auto max-w-[680px] text-center md:heading-2'
const card = 'rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 hover:rotate-0'
const section = 'mx-auto max-w-5xl px-6 py-16 md:py-24'
const TILTS = ['md:-rotate-1', 'md:rotate-1']

/** The countdown as the Dynamic Island shows it over other apps (rootit: src/live/timer-layout.tsx), a bit larger than life. */
function DynamicIsland() {
  return (
    <div aria-hidden className="mt-2 flex h-14 w-full max-w-[320px] items-center justify-between rounded-full bg-[#000] pr-6 pl-2.5">
      <span className="relative flex size-9 items-center justify-center">
        <svg viewBox="0 0 36 36" fill="none" strokeWidth="4" className="absolute inset-0 -rotate-90 text-amber">
          <circle cx="18" cy="18" r="16" stroke="currentColor" opacity="0.25" />
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeLinecap="round" pathLength="100" strokeDasharray="61 100" />
        </svg>
        <img src="/img/icons/unlock.svg" alt="" width={20} height={20} loading="lazy" />
      </span>
      <span className="heading-6 text-amber tabular-nums">18:24</span>
    </div>
  )
}

function Home() {
  const locale = useLocale()
  const benefits = [
    { icon: '/img/icons/coin.svg', color: 'bg-butter', title: m.b1_title(), body: m.b1_body() },
    { icon: '/img/icons/focus.svg', color: 'bg-peach', title: m.b2_title(), body: m.b2_body() },
    { icon: '/img/rootit_plant_stage_5.png', color: 'bg-mint', title: m.b3_title(), body: m.b3_body() },
    { icon: '/img/icons/sunrise.svg', color: 'bg-lilac', title: m.b4_title(), body: m.b4_body() },
  ]
  // The phones run off the edge of their card: the first two off the bottom, the last one off the top.
  const steps = [
    { image: 'block', color: 'bg-sky', at: 'self-end', title: m.s1_title(), body: m.s1_body(), alt: m.s1_alt() },
    { image: 'earn', color: 'bg-butter', at: 'self-end md:order-first', title: m.s2_title(), body: m.s2_body(), alt: m.s2_alt() },
    {
      image: 'spend',
      color: 'bg-mint',
      at: 'order-first self-start md:order-none',
      title: m.s3_title(),
      body: m.s3_body(),
      alt: m.s3_alt(),
    },
  ]
  const live = [
    { image: 'earn', label: m.live_earn(), alt: m.live_earn_alt() },
    { image: 'spend', label: m.live_spend(), alt: m.live_spend_alt() },
  ]
  const trial = [
    [m.today(), m.today_body()],
    [m.day2(), m.day2_body()],
    [m.day3(), m.day3_body()],
  ]
  return (
    <>
      <Nav />
      <main id="main" className="overflow-x-clip">
        <section className="relative bg-[radial-gradient(80%_60%_at_50%_0%,var(--color-mint)_0%,transparent_100%)] pt-32 md:pt-36">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pb-6 text-center">
            <RollingHeadline />
            <p className="max-w-[500px] body-3 text-muted md:text-lg md:leading-7">{m.hero_sub()}</p>
            <div className="mt-2 flex flex-col items-center gap-3">
              <StoreButton />
              <p className="caption-5 text-muted">{m.hero_note()}</p>
            </div>
          </div>
          <HeroVisual />
        </section>

        <div className="relative bg-background">
          <Tagline />
        </div>

        <section id="how" className="mx-auto max-w-5xl px-2 py-16 sm:px-6 md:py-24">
          <Reveal className="mb-10 flex flex-col items-center gap-4 px-4">
            <h2 className={title}>{m.how_title()}</h2>
            <p className="max-w-[560px] text-center title-2 text-muted">{m.how_body()}</p>
          </Reveal>
          <ol className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <li key={step.image}>
                <Reveal className={`grid overflow-hidden rounded-4xl md:grid-cols-2 md:items-center ${step.color}`}>
                  <div className="px-6 py-10 md:p-12">
                    <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-surface heading-5">
                      {i + 1}
                    </span>
                    <h3 className="mt-6 heading-4">{step.title}</h3>
                    <p className="mt-4 body-3 text-muted">{step.body}</p>
                  </div>
                  <img
                    src={`/img/how-${step.image}-${locale}-1040.webp`}
                    srcSet={`/img/how-${step.image}-${locale}-520.webp 520w, /img/how-${step.image}-${locale}-1040.webp 1040w`}
                    sizes="(min-width: 1024px) 488px, (min-width: 768px) 50vw, 100vw"
                    alt={step.alt}
                    width={1040}
                    height={920}
                    loading="lazy"
                    className={`h-auto w-full ${step.at}`}
                  />
                </Reveal>
              </li>
            ))}
          </ol>
          {/* One card on a wide screen. On a phone the second iPhone gets its own, so both run off the bottom of a card. */}
          <Reveal className="mt-4 grid overflow-hidden rounded-4xl md:grid-cols-2">
            <div className="flex flex-col items-center gap-4 bg-lilac px-6 pt-10 pb-8 text-center md:col-span-2 md:pt-12">
              <h3 className="heading-4 text-balance">{m.live_title()}</h3>
              <p className="max-w-[560px] body-3 text-pretty text-muted">{m.live_body()}</p>
              <DynamicIsland />
            </div>
            {live.map((phone) => (
              <figure
                key={phone.image}
                className="flex flex-col items-center gap-4 overflow-hidden rounded-b-4xl bg-lilac last:mt-4 last:rounded-t-4xl last:pt-10 md:rounded-none md:last:mt-0 md:last:rounded-none md:last:pt-0"
              >
                <figcaption className="title-4 rounded-full bg-surface px-4 py-2">{phone.label}</figcaption>
                <img
                  src={`/img/live-${phone.image}-${locale}-1040.webp`}
                  srcSet={`/img/live-${phone.image}-${locale}-520.webp 520w, /img/live-${phone.image}-${locale}-1040.webp 1040w`}
                  sizes="(min-width: 1024px) 488px, (min-width: 768px) 50vw, 100vw"
                  alt={phone.alt}
                  width={1040}
                  height={780}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </figure>
            ))}
          </Reveal>
          <div className="mt-10 flex justify-center">
            <StoreButton />
          </div>
        </section>

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.problem_title()}</h2>
              <p className="max-w-[680px] text-center title-2 text-muted">{m.problem_body()}</p>
            </div>
            <h3 className="text-center heading-4">{m.benefits_title()}</h3>
            <ul className="grid w-full gap-4 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <li key={b.title} className={`${card} ${b.color} ${TILTS[i % 2]}`}>
                  <img src={b.icon} alt="" width={64} height={64} loading="lazy" className="size-16" />
                  <h4 className="mt-4 heading-5">{b.title}</h4>
                  <p className="mt-2 body-3 text-muted">{b.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="plant" className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.shop_title()}</h2>
              <p className="max-w-[560px] text-center body-3 text-muted">{m.shop_body()}</p>
            </div>
            <Shop />
          </Reveal>
        </section>

        <section className={section}>
          <Reveal className="flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h2 className={title}>{m.trial_title()}</h2>
              <p className="max-w-[560px] text-center body-3 text-muted">{m.trial_body()}</p>
            </div>
            <ol className="grid w-full gap-4 md:grid-cols-3">
              {trial.map(([when, body]) => (
                <li key={when} className="rounded-3xl border border-line bg-surface p-6">
                  <h3 className="heading-5 text-ember">{when}</h3>
                  <p className="mt-2 body-3 text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>
        <section id="faq" className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          <Reveal className="flex flex-col gap-10">
            <h2 className={title}>{m.faq_title()}</h2>
            <Accordion type="single" collapsible className="flex flex-col gap-2">
              {faq().map(([q, a]) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-8">
          <Reveal>
            <Link
              to="/blog/how-to-stop-doomscrolling"
              className="group flex flex-col gap-4 rounded-3xl bg-lilac p-6 transition-transform duration-500 ease-out-soft hover:-translate-y-1 active:translate-y-0 sm:flex-row sm:items-center sm:gap-6"
            >
              <img src="/img/icons/winddown.svg" alt="" width={80} height={80} loading="lazy" className="size-20 shrink-0" />
              <div>
                <h2 className="heading-5">{m.guide_title()}</h2>
                <p className="mt-2 body-3 text-muted">{m.guide_body()}</p>
                <span className="mt-3 inline-flex items-center gap-2 button-sm text-forest">
                  {m.guide_link()}
                  <ArrowRightIcon
                    aria-hidden
                    weight="bold"
                    className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
            <Link
              to="/blog"
              className="mx-auto mt-4 flex min-h-11 w-fit items-center rounded-lg px-2 button-sm text-forest underline underline-offset-4"
            >
              {m.guide_all()}
            </Link>
          </Reveal>
        </section>

        <section className="mx-auto max-w-5xl px-2 py-16 sm:px-6">
          <Reveal className="flex flex-col items-center gap-6 overflow-hidden rounded-4xl bg-sky px-6 pt-16 pb-8 text-center">
            <h2 className={title}>{m.final_title()}</h2>
            <p className="max-w-[560px] title-2 text-muted">{m.final_body()}</p>
            <StoreButton />
            <p className="body-6 text-muted">{m.hero_note()}</p>
            {/* Desktop only: a phone cannot scan its own screen, and has the button above. */}
            <div className="hidden flex-col items-center gap-3 md:flex">
              <QrCode className="size-32" />
              <p className="max-w-[320px] caption-2 text-muted">{SITE.appStoreUrl ? m.qr_scan() : m.qr_soon()}</p>
            </div>
            <Garden />
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}
