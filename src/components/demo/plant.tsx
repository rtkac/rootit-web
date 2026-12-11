// Port of the design canvas plant (Plant.dc.html, emerald leaves and clay pot): tiles, colours and motion.
const POT = ['...SSSSSSSSS...', '..RRRRRRRRRRR..', '...QPPPPPPPQ...', '...QPPPPPPPQ...', '....QPPPPPQ....']

const STAGES = {
  3: [
    '.......d.......',
    '......dcd......',
    '.....dcbcd.....',
    '...cb..a..bc...',
    '..cbbc.a.cbbc..',
    '...cbc.a.cbc...',
    '.......a.......',
    '.......a.......',
  ],
  4: [
    '.......d.......',
    '......dcd......',
    '....d.cbc.d....',
    '...dcb.a.bcd...',
    '..cbbcbabcbbc..',
    '...cbbcabcbb...',
    '....cb.a.bc....',
    '..dcbb.a.bbcd..',
    '..cbbc.a.cbbc..',
    '...cc..a..cc...',
    '.......a.......',
    '.......a.......',
  ],
  5: [
    '......fff......',
    '.....fgggf.....',
    '......fff......',
    '.......a.......',
    '....d.dcd.d....',
    '...dcb.a.bcd...',
    '..cbbcbabcbbc..',
    '...cbbcabcbb...',
    '....cb.a.bc....',
    '.f.dcbb.a.bbcd.',
    '..cbbc.a.cbbc.f',
    '...cc..a..cc...',
    '.......a.......',
    '.......a.......',
  ],
}

const COLORS: Record<string, string> = {
  a: '#0f5a3a',
  b: '#1c9a5c',
  c: '#35d07f',
  d: '#b8ff6a',
  f: '#ff6f61',
  g: '#ffc857',
  P: '#c4683f',
  Q: '#8f4526',
  R: '#e5895f',
  S: '#2b1d14',
}

// The characters that drift up behind the plant: column, row, character.
const TRAIL = [
  [2, 20, '{'],
  [22, 18, '}'],
  [3, 12, '('],
  [21, 10, ')'],
  [5, 6, '['],
  [19, 5, ']'],
  [1, 16, '-'],
  [23, 14, '='],
  [6, 22, ':'],
  [18, 21, '.'],
  [4, 3, '.'],
  [20, 2, ':'],
  [12, 1, '-'],
  [9, 24, '='],
  [16, 24, '-'],
] as const

export type PlantStage = keyof typeof STAGES

type Props = {
  stage: PlantStage
  cell?: number
  colors?: Record<string, string>
  /** The theme's colors of the glow behind the plant and of the drifting characters. */
  glow?: string
  trail?: string
}

export function Plant({ stage, cell = 8, colors, glow = '#35d07f', trail = '#7debaa' }: Props) {
  const palette = { ...COLORS, ...colors }
  const rows = [...STAGES[stage], ...POT]
  const top = 22 - rows.length
  return (
    <div aria-hidden className="relative mx-auto shrink-0" style={{ width: 25 * cell, height: 26 * cell }}>
      <div
        className="plant-glow absolute inset-x-0"
        style={{ top: 2 * cell, height: Math.round(26 * cell * 0.85), background: `radial-gradient(closest-side, ${glow}4d, transparent)` }}
      />
      {TRAIL.map(([x, y, ch], i) => (
        <span
          key={i}
          className="plant-trail absolute font-['JetBrains_Mono_Variable'] leading-none"
          style={{
            color: `${trail}66`,
            left: x * cell,
            top: y * cell,
            fontSize: Math.max(7, Math.round(cell * 1.05)),
            animationDelay: `${(i * 0.9) % 5.5}s`,
          }}
        >
          {ch}
        </span>
      ))}
      <div className="plant-sway absolute" style={{ left: 5 * cell, top: 3 * cell, width: 15 * cell, height: 22 * cell }}>
        {rows.flatMap((row, y) =>
          [...row].map((ch, x) =>
            ch === '.' ? null : (
              <span
                key={`${x}-${y}`}
                className={'bcdfg'.includes(ch) && (x * 3 + y * 5) % 4 === 0 ? 'plant-shim absolute' : 'absolute'}
                style={{
                  left: x * cell,
                  top: (y + top) * cell,
                  width: cell - 1,
                  height: cell - 1,
                  borderRadius: 1,
                  background: palette[ch],
                  boxShadow: 'dfg'.includes(ch) ? `0 0 ${Math.round(cell * 0.9)}px ${palette[ch]}` : undefined,
                  animationDelay: `${((x * 7 + y * 13) % 10) / 3}s`,
                }}
              />
            ),
          ),
        )}
      </div>
    </div>
  )
}
