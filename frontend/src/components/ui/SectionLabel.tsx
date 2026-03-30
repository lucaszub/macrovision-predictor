interface Props { children: React.ReactNode }

export function SectionLabel({ children }: Props) {
  return (
    <div className="flex items-center gap-2 mb-3 text-[9px] font-bold tracking-[0.15em] uppercase text-text-dim">
      {children}
      <div className="flex-1 h-px bg-border-dim" />
    </div>
  )
}
