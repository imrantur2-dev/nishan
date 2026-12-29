import { useMemo, useState } from 'react'
import type { Product } from '@/data/catalog'
import { type GroupId, options } from '@/data/filters'
import { useProducts } from '@/data/sheet'

export type Picked = Partial<Record<GroupId, string[]>>
export type Sort = 'featured' | 'cheap' | 'dear'

const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').replace(/[’'`]/g, '').normalize('NFD').replace(/[\u0300-\u0305]/g, '')
const text = (p: Product) => {
  const tags = (['gender', 'season', 'character', 'occasion'] as const).flatMap((g) =>
      options[g].filter((o) => [p[g]].flat().includes(o.id)).map((o) => o.label),
    )
  return norm([p.brand, p.name, p.alias, ...Object.values(p.notes).flat(), ...tags, ...(p.gift?.items ?? [])].join(' '))
}
const cache = new WeakMap<Product, string>()
const index = (p: Product) => {
  if (!cache.has(p)) cache.set(p, text(p))
  return cache.get(p)!
}
const formats = (p: Product) => (p.gift ? ['gift'] : [p.volumes.some((v) => v.ml <= 10) && 'decant', p.volumes.some((v) => v.ml > 10) && 'full'])
const values = (p: Product, g: GroupId) => (g === 'format' ? formats(p) : [p[g]].flat())
const fits = (p: Product, picked: Picked, words: string[]) =>
  words.every((w) => index(p).includes(w)) &&
  (Object.keys(picked) as GroupId[]).every((g) => !picked[g]?.length || picked[g].some((id) => values(p, g).includes(id)))

export function useCatalog() {
  const catalog = useProducts()
  const [picked, setPicked] = useState<Picked>({})
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('featured')
  const words = useMemo(() => norm(query).split(/\s+/).filter(Boolean), [query])

  const list = useMemo(() => {
    const found = catalog.filter((p) => fits(p, picked, words))
    const min = (p: Product) => p.volumes[0].price
    if (sort !== 'featured') found.sort((a, b) => (sort === 'cheap' ? min(a) - min(b) : min(b) - min(a)))
    return found
  }, [catalog, picked, words, sort])

  const active = Object.values(picked).reduce((s, ids) => s + (ids?.length ?? 0), 0)
  return {
    list, picked, query, sort, active, setQuery, setSort,
    clean: active === 0 && words.length === 0 && sort === 'featured',
    has: (g: GroupId, id: string) => picked[g]?.includes(id) ?? false,
    toggle: (g: GroupId, id: string) =>
      setPicked((p) => ({ ...p, [g]: p[g]?.includes(id) ? p[g].filter((x) => x !== id) : [...(p[g] ?? []), id] })),
    only: (g: GroupId, id: string | null) => setPicked((p) => ({ ...p, [g]: id ? [id] : [] })),
    apply: (next: Picked) => setPicked(next),
    reset: () => {
      setPicked({})
      setQuery('')
      setSort('featured')
    },
    /** Сколько найдётся, если выбрать этот вариант вместе с остальными критериями. */
    countWith: (g: GroupId, id: string) => catalog.filter((p) => fits(p, { ...picked, [g]: [id] }, words)).length,
  }
}
export type Catalog = ReturnType<typeof useCatalog>
