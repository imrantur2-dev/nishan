import { sections } from '@/data/filters'
import type { Catalog, Sort } from '@/hooks/useCatalog'
import { plural } from '@/lib/order'
import { Chips } from './Chips'
import { Sheet } from './Sheet'

const sorts: [Sort, string][] = [
  ['featured', 'Выбор бутика'],
  ['cheap', 'Сначала дешевле'],
  ['dear', 'Сначала дороже'],
]

export function FilterSheet({ catalog, open, onOpenChange, onShow }: { catalog: Catalog; onShow: () => void; open: boolean; onOpenChange: (o: boolean) => void }) {
  const n = catalog.list.length
  return (
    <Sheet
      footer={
        <div className="flex gap-2">
          {!catalog.clean && (
            <button className="btn-line w-auto! shrink-0 px-4! text-[15px]!" onClick={catalog.reset} type="button">
              Сбросить всё
            </button>
          )}
          <button className="btn px-2! text-[15px]! whitespace-nowrap" onClick={() => {
              onOpenChange(false)
              onShow()
            }} type="button">
            {n ? `Показать ${n} ${plural(n, 'аромат', 'аромата', 'ароматов')}` : 'Ничего не найдено'}
          </button>
        </div>
      }
      onOpenChange={onOpenChange}
      open={open}
      title="Подобрать аромат"
    >
      <div className="divide-y divide-gold/40 px-5 pb-6">
        {sections.map((s) => (
          <section className="py-4 first:pt-1" key={s.title}>
            <h3 className="mb-3 text-[15px] font-semibold">{s.title}</h3>
            <div className="flex flex-wrap gap-2">
              {s.groups.map((g) => (
                <Chips catalog={catalog} counts group={g} key={g} />
              ))}
            </div>
          </section>
        ))}
        <section className="py-4">
          <h3 className="mb-3 text-[15px] font-semibold">Порядок</h3>
          <div className="flex flex-wrap gap-2">
            {sorts.map(([id, label]) => (
              <button aria-pressed={catalog.sort === id} className="chip" key={id} onClick={() => catalog.setSort(id)} type="button">
                {label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </Sheet>
  )
}
