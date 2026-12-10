import { m } from '#/paraglide/messages'

// The app's welcome headline: a fixed lead and a rolling reward word.
export function RollingHeadline() {
  const words = [m.hero_word1(), m.hero_word2(), m.hero_word3(), m.hero_word4(), m.hero_word5()]
  return (
    <h1 className="w-full">
      <span className="sr-only">{m.hero_a11y()}</span>
      <span aria-hidden className="flex flex-col gap-2">
        <span className="body-7 sm:body-8">{m.hero_lead()}</span>
        <span className="grid justify-items-center pb-4 lg:justify-items-start">
          {words.map((word, i) => (
            <span
              key={word}
              className="roll heading-2 text-mint underline decoration-mint/65 decoration-dotted decoration-4 underline-offset-8 [grid-area:1/1] sm:heading-7"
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
