import { Plant } from '#/components/demo/plant'
import { m } from '#/paraglide/messages'

// Colours of the app's plant shop, from its design (A10 Plant and shop).
const LOOKS = [
  {
    name: m.shop_look_forest,
    sky: 'from-[#14603c] via-[#0a2f20] to-[#050a07]',
    glow: '#35d07f',
    trail: '#8dffb8',
    colors: {} as Record<string, string>,
  },
  {
    name: m.shop_look_ocean,
    sky: 'from-[#12507a] via-[#0a2c47] to-[#050a10]',
    glow: '#3b9ad6',
    trail: '#8fd8ff',
    // Mint leaves, stone pot, daisy
    colors: {
      a: '#0c4f55',
      b: '#178f8f',
      c: '#3fd6c4',
      d: '#c8fff2',
      P: '#8aa0b6',
      Q: '#4d6178',
      R: '#b6c6d6',
      S: '#26303b',
      f: '#f2f7f3',
      g: '#ffc857',
    },
  },
  {
    name: m.shop_look_dusk,
    sky: 'from-[#4a2a7a] via-[#2a1a4a] to-[#0a0714]',
    glow: '#8a62e0',
    trail: '#cdb6ff',
    // Violet leaves, gold pot, blush flower
    colors: {
      a: '#3b2a6b',
      b: '#7a5bd6',
      c: '#a98bff',
      d: '#e3d9ff',
      P: '#e0b043',
      Q: '#a97d1c',
      R: '#ffd870',
      S: '#3a2a08',
      f: '#ff9ec4',
      g: '#ffe08a',
    },
  },
]

const GROUPS = [
  {
    title: m.shop_pots,
    body: m.shop_pots_body,
    color: 'bg-peach',
    swatches: ['#c4683f', '#8aa0b6', '#d9c08c', '#3b4656', '#c2677f', '#e0b043'],
  },
  {
    title: m.shop_leaves,
    body: m.shop_leaves_body,
    color: 'bg-mint',
    swatches: ['#35d07f', '#3fd6c4', '#a6cf3a', '#ffc15e', '#6ab7ff', '#a98bff'],
  },
  {
    title: m.shop_flowers,
    body: m.shop_flowers_body,
    color: 'bg-butter',
    swatches: ['#ff6f61', '#e8344a', '#ffffff', '#a98bff', '#ff9ec4'],
  },
  {
    title: m.shop_themes,
    body: m.shop_themes_body,
    color: 'bg-lilac',
    swatches: ['#14603c', '#12507a', '#4a2a7a', '#7a3a14', '#7a1f4a', '#3a4452'],
  },
]

export function Shop() {
  return (
    <>
      <ul className="grid w-full gap-4 sm:grid-cols-3">
        {LOOKS.map((look) => (
          <li key={look.name()} className={`flex flex-col items-center gap-2 rounded-3xl bg-linear-to-b px-4 pt-4 pb-6 ${look.sky}`}>
            <Plant stage={5} cell={7} colors={look.colors} glow={look.glow} trail={look.trail} />
            <p className="title-3 text-[#f2f7f3]">{look.name()}</p>
          </li>
        ))}
      </ul>
      <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group) => (
          <li key={group.title()} className={`rounded-3xl p-6 ${group.color}`}>
            <div aria-hidden className="flex gap-2">
              {group.swatches.map((c) => (
                <span key={c} className="size-4 rounded-full border border-foreground/10" style={{ background: c }} />
              ))}
            </div>
            <h3 className="mt-4 heading-5">{group.title()}</h3>
            <p className="mt-2 body-3 text-muted">{group.body()}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
