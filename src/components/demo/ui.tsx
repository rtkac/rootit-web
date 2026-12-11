export const glass = 'border border-[#fff]/[.11] bg-[#fff]/[.06]'
export const muted = 'text-[#f2f7f3]/70'

export const Svg = ({ d, size = 20, width = 1.8 }: { d: string; size?: number; width?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
)

/** Looks like an app button; it is only a picture of one. */
export const Button = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <div className={className}>{children}</div>
)

export function Meter({ label, children, share }: { label: string; children: React.ReactNode; share: number }) {
  return (
    <div className={`${glass} rounded-[22px] px-[16px] py-[12px]`}>
      <div className="flex items-baseline justify-between gap-2 text-[13px]">
        <span className={muted}>{label}</span>
        <span className="font-semibold tabular-nums">{children}</span>
      </div>
      <div className="mt-[8px] h-[8px] overflow-hidden rounded-[4px] bg-[#fff]/10">
        <div
          className="h-full origin-left rounded-[4px] bg-linear-to-r from-[#35d07f] to-[#b8ff6a]"
          style={{ transform: `scaleX(${Math.min(1, share)})` }}
        />
      </div>
    </div>
  )
}
