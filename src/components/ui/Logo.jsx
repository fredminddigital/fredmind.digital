export function Logo({ compact = false, light = false }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`logo-mark grid place-items-center rounded-xl bg-ink ${compact ? 'h-9 w-9' : 'h-10 w-10'}`}
        aria-hidden="true"
      >
        <i />
      </span>
      <span className="leading-tight">
        <b className={`block text-[15px] ${light ? 'text-white' : 'text-ink'}`}>
          FRED<span className="text-mint">MIND</span>
        </b>
        <small className={`${light ? 'text-[#82988a]' : 'text-copy'} ${compact ? 'text-[10px]' : 'text-xs'}`}>
          Digital
        </small>
      </span>
    </span>
  )
}
