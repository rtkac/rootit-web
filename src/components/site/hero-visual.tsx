import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

// Notes in the app's own words, floating beside the phones on wide screens.
export function HeroVisual() {
  const notes = [
    { icon: 'lock', title: 'Rootit', body: m.d_resting({ app: m.d_feed() }), at: 'top-12 left-0 -rotate-3', delay: '0s' },
    { icon: 'walk', title: m.d_a_walk(), body: `+20 ${m.d_min()} ${m.d_added()}`, at: 'top-1/2 right-0 rotate-3', delay: '1.5s' },
    { icon: 'unlock', title: 'Rootit', body: m.d_pill_unlocked({ n: 15 }), at: 'bottom-16 left-4 rotate-2', delay: '3s' },
  ]
  return (
    <div className="relative mx-auto w-full max-w-6xl">
      {/* The hill the phones stand on */}
      <div aria-hidden className="absolute -bottom-24 left-1/2 h-72 w-[160%] -translate-x-1/2 rounded-[50%] bg-mint" />
      <img
        src="/img/hero-app.webp"
        alt={m.hero_image_alt()}
        width={1440}
        height={1080}
        fetchPriority="high"
        className="relative mx-auto h-auto w-full max-w-3xl"
      />
      <ul aria-hidden className="hidden lg:block">
        {notes.map((n) => (
          <li
            key={n.icon}
            className={cn(
              'float absolute flex w-60 items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-xl shadow-forest/15',
              n.at,
            )}
            style={{ animationDelay: n.delay }}
          >
            <img src={`/img/icons/${n.icon}.svg`} alt="" width={40} height={40} />
            <span>
              <span className="block caption-3 text-muted">{n.title}</span>
              <span className="block body-5">{n.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
