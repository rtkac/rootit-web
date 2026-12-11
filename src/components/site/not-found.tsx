import { Link } from '@tanstack/react-router'

import { m } from '#/paraglide/messages'

export function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <img src="/img/rootit_plant_stage_1.png" alt="" width={192} height={192} />
      <p className="caption-3 text-forest">404</p>
      <h1 className="heading-3">{m.nf_title()}</h1>
      <p className="body-3 text-muted">{m.nf_body()}</p>
      <Link
        to="/"
        className="rounded-full bg-linear-to-br from-amber to-coral px-3 py-2 button-md text-ink transition-[transform,opacity] hover:opacity-90 active:scale-[0.98]"
      >
        {m.back_home()}
      </Link>
    </main>
  )
}
