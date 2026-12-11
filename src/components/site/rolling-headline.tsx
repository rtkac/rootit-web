import { m } from '#/paraglide/messages'

// The app's welcome headline: a quiet lead and a large rolling reward word with a dotted underline.
export function RollingHeadline() {
  const words = [m.hero_word1(), m.hero_word2(), m.hero_word3(), m.hero_word4(), m.hero_word5()]
  return (
    <h1 className="w-full text-center">
      <span className="sr-only">{m.hero_a11y()}</span>
      <span aria-hidden className="flex flex-col items-center">
        <span className="body-7 md:text-6xl md:leading-none">{m.hero_lead()}</span>
        <span className="grid justify-items-center">
          {words.map((word, i) => (
            <span
              key={word}
              className="roll pb-4 text-[length:min(17vw,4.5rem)] leading-[1.2] font-semibold tracking-tight text-forest underline decoration-forest/50 decoration-dotted decoration-[0.065em] underline-offset-[0.14em] [grid-area:1/1] md:text-8xl"
              style={{ animationDelay: `${i * 2.8}s` }}
            >
              {word}
            </span>
          ))}
        </span>
      </span>
    </h1>
  )
}
