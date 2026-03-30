interface Props { tooltip: string }

export function InfoDot({ tooltip }: Props) {
  return (
    <span
      className="w-[14px] h-[14px] rounded-full border border-border-dim inline-flex items-center justify-center text-[8px] text-text-dim cursor-help hover:border-accent hover:text-accent transition-colors"
      title={tooltip}
    >
      ?
    </span>
  )
}
