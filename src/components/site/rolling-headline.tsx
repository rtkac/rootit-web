import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

// The app's welcome headline: a fixed lead and a rolling reward word, here as a sticker.
const STICKERS = ['bg-amber -rotate-2', 'bg-mint rotate-1', 'bg-lilac -rotate-1', 'bg-sky rotate-2', 'bg-peach -rotate-2']

export function RollingHeadline() {
  const words = [m.hero_word1(), m.hero_word2(), m.hero_word3(), m.hero_word4(), m.hero_word5()]
  return (
    <h1 className="w-full text-center">
      <span className="sr-only">{m.hero_a11y()}</span>
      <span aria-hidden className="flex flex-col gap-3">
        <span className="heading-2 md:heading-8">{m.hero_lead()}</span>
        <span className="grid justify-items-center">
          {words.map((word, i) => (
            <span key={word} className="roll [grid-area:1/1]" style={{ animationDelay: `${i * 2.8}s` }}>
              <span className={cn('inline-block rounded-3xl px-4 pt-1 pb-3 heading-2 text-ink md:px-8 md:heading-8', STICKERS[i])}>
                {word}
              </span>
            </span>
          ))}
        </span>
      </span>
    </h1>
  )
}
