import { cn } from '@/lib/cn'

/**
 * Metadata line such as "Residential · Jakarta · 2025". Labels are visually hidden but read aloud,
 * so a screen reader hears "Category Residential, Location Jakarta, Year 2025".
 */
export function MetaRow({ items, className }: { items: { label: string; value: string }[]; className?: string }) {
  return (
    <dl className={cn('flex flex-wrap items-baseline gap-x-3 gap-y-1 text-meta text-ink-muted tabular-nums', className)}>
      {items.map(({ label, value }, i) => (
        <div key={label} className="flex items-baseline gap-3">
          {i > 0 ? <span aria-hidden="true">·</span> : null}
          <dt className="sr-only">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
