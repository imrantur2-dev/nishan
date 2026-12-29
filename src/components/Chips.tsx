import { type GroupId, options } from '@/data/filters'
import type { Catalog } from '@/hooks/useCatalog'

/** Чипсы одного критерия. counts: показать, сколько ароматов найдётся. */
export function Chips({ group, catalog, counts }: { group: GroupId; catalog: Catalog; counts?: boolean }) {
  return options[group].map((o) => {
    const on = catalog.has(group, o.id)
    const n = counts ? catalog.countWith(group, o.id) : 1
    return (
      <button
        aria-pressed={on}
        className="chip disabled:cursor-default disabled:opacity-45"
        disabled={!on && n === 0}
        key={o.id}
        onClick={(e) => {
          catalog.toggle(group, o.id)
          if (!counts) e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
        }}
        type="button"
      >
        {o.color && <span aria-hidden className="size-2.5 rounded-full ring-1 ring-white/50" style={{ background: o.color }} />}
        {o.label}
        {counts && <span className="text-[13px] opacity-75">{n}</span>}
      </button>
    )
  })
}
