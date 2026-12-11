// The app's plant, growing from seed to flower along a hill.
const SIZES = ['size-16 sm:size-24', 'size-20 sm:size-32', 'size-24 sm:size-40', 'size-20 sm:size-48 max-sm:hidden', 'size-32 sm:size-56']

export function Garden() {
  return (
    <div aria-hidden className="relative mt-8 flex w-full items-end justify-center gap-1 sm:gap-4">
      <div className="absolute -bottom-24 left-1/2 h-40 w-[140%] -translate-x-1/2 rounded-[50%] bg-leaf/30" />
      {SIZES.map((size, i) => (
        <img
          key={size}
          src={`/img/rootit_plant_stage_${i + 1}.png`}
          alt=""
          width={512}
          height={512}
          loading="lazy"
          className={`relative ${size}`}
        />
      ))}
    </div>
  )
}
