import { m } from '#/paraglide/messages'

export function HeroVisual() {
  return <img src="/img/hero-app.webp" alt={m.hero_image_alt()} width={1440} height={1080} fetchPriority="high" className="mx-auto h-auto w-full max-w-2xl" />
}
