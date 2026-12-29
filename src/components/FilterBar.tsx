import { SlidersHorizontal } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { options, sections } from '@/data/filters'
import type { Catalog } from '@/hooks/useCatalog'
import { cn } from '@/lib/utils'
import { Chips } from './Chips'

const tabs = sections.slice(1)

export function FilterBar({ catalog, onFilters }: { catalog: Catalog; onFilters: () => void }) {
  const [tab, setTab] = useState(0)
  const gender = catalog.picked.gender ?? []
  const people = [{ id: null, label: 'Все' }, ...options.gender]
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-9 sm:px-6">
        <div aria-label="Для кого" className="grid grid-cols-4 rounded-full bg-sand p-1 sm:max-w-lg" role="group">
          {people.map((o) => {
            const on = o.id ? gender.includes(o.id) : gender.length === 0
            return (
              <button
                aria-pressed={on}
                className={cn('relative h-10 rounded-full text-[14px] transition-colors sm:text-[15px]', on && 'font-medium text-paper')}
                key={o.label}
                onClick={() => catalog.only('gender', o.id)}
                type="button"
              >
                {on && gender.length < 2 && (
                  <motion.span className="absolute inset-0 rounded-full bg-wine" layoutId="gender" transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }} />
                )}
                {on && gender.length > 1 && <span className="absolute inset-0 rounded-full bg-wine" />}
                <span className="relative">{o.label}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-1 flex gap-5" role="tablist" aria-label="Критерии">
          {tabs.map((s, i) => {
            const n = s.groups.reduce((k, g) => k + (catalog.picked[g]?.length ?? 0), 0)
            return (
              <button
                aria-controls="criteria"
                aria-selected={tab === i}
                className={cn('relative flex h-11 items-center gap-1.5 text-[14px] whitespace-nowrap sm:text-[15px]', tab === i ? 'font-medium text-wine' : 'text-muted')}
                key={s.tab}
                onClick={() => setTab(i)}
                role="tab"
                type="button"
              >
                {s.tab}
                {n > 0 && <span className="flex size-4.5 items-center justify-center rounded-full bg-wine text-[11px] font-medium text-paper">{n}</span>}
                {tab === i && <motion.span className="absolute inset-x-0 bottom-1 h-px bg-gold" layoutId="tab" />}
              </button>
            )
          })}
        </div>
      </div>
      <div className="sticky top-0 z-20 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center sm:px-6">
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="no-scrollbar flex flex-1 gap-2 overflow-x-auto px-4 pt-0.5 pb-1.5 sm:py-2 sm:px-0"
            id="criteria"
            initial={{ opacity: 0, x: 16 }}
            key={tab}
            role="tabpanel"
            transition={{ duration: 0.25 }}
          >
            {tabs[tab].groups.map((g) => (
              <Chips catalog={catalog} group={g} key={g} />
            ))}
          </motion.div>
          <button className="chip ml-3 hidden sm:flex" onClick={onFilters} type="button">
            <SlidersHorizontal className="size-4" /> Все фильтры
          </button>
        </div>
      </div>
    </>
  )
}
