// Same tile map and colours as the app's PixelPlant.
const POT = ['...SSSSSSSSS...', '..RRRRRRRRRRR..', '...QPPPPPPPQ...', '...QPPPPPPPQ...', '....QPPPPPQ....']

const STAGES = {
  3: ['.......d.......', '......dcd......', '.....dcbcd.....', '...cb..a..bc...', '..cbbc.a.cbbc..', '...cbc.a.cbc...', '.......a.......', '.......a.......'],
  4: [
    '.......d.......', '......dcd......', '....d.cbc.d....', '...dcb.a.bcd...', '..cbbcbabcbbc..', '...cbbcabcbb...',
    '....cb.a.bc....', '..dcbb.a.bbcd..', '..cbbc.a.cbbc..', '...cc..a..cc...', '.......a.......', '.......a.......',
  ],
  5: [
    '......fff......', '.....fgggf.....', '......fff......', '.......a.......', '....d.dcd.d....', '...dcb.a.bcd...',
    '..cbbcbabcbbc..', '...cbbcabcbb...', '....cb.a.bc....', '.f.dcbb.a.bbcd.', '..cbbc.a.cbbc.f', '...cc..a..cc...',
    '.......a.......', '.......a.......',
  ],
}

const COLORS: Record<string, string> = {
  a: '#0f5a3a', b: '#1c9a5c', c: '#35d07f', d: '#b8ff6a', f: '#ff6f61', g: '#ffc857',
  P: '#c4683f', Q: '#8f4526', R: '#e5895f', S: '#2b1d14',
}

export type PlantStage = keyof typeof STAGES

export function Plant({ stage, cell = 8 }: { stage: PlantStage; cell?: number }) {
  const rows = [...STAGES[stage], ...POT]
  // Every stage gets the height of the tallest one, so the screen below never jumps.
  const height = STAGES[5].length + POT.length
  const top = height - rows.length
  return (
    <div aria-hidden className="relative mx-auto shrink-0" style={{ width: 15 * cell, height: height * cell }}>
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) =>
          ch === '.' ? null : (
            <span
              key={`${x}-${y}`}
              className={'dfg'.includes(ch) ? 'shimmer absolute' : 'absolute'}
              style={{
                left: x * cell,
                top: (y + top) * cell,
                width: cell - 1,
                height: cell - 1,
                borderRadius: 1,
                background: COLORS[ch],
                boxShadow: 'dfg'.includes(ch) ? `0 0 ${cell}px ${COLORS[ch]}` : undefined,
                animationDelay: `${((x * 7 + y * 3) % 16) * 200}ms`,
              }}
            />
          ),
        ),
      )}
    </div>
  )
}
