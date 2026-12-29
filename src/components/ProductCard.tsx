import { motion } from 'motion/react'
import { useState } from 'react'
import type { Product } from '@/data/catalog'
import { find } from '@/data/filters'
import { volumeLabel } from '@/lib/order'
import { brokenPhoto, productPhoto } from '@/lib/photos'
import { AddButton } from './AddButton'
import { Price } from './Price'
import { VolumePicker } from './VolumePicker'

export const genderTag = { her: 'Для\u00A0неё', him: 'Для\u00A0него', uni: 'Унисекс' }
export const tags = (p: Product) =>
  [find('season', p.season[0])?.short, find('character', p.character[0])?.short, genderTag[p.gender]].filter(Boolean).join(' • ')

/** size: какой объём показать первым, если включён фильтр «Распив» или «Флаконы». */
export function ProductCard({ product: p, size, eager, onOpen }: { product: Product; size?: 'decant' | 'full'; eager?: boolean; onOpen: (id: string) => void }) {
  const start = size === 'full' ? p.volumes.find((v) => v.ml > 10) : size === 'decant' ? p.volumes.findLast((v) => v.ml <= 10) : p.volumes[0]
  const [ml, setMl] = useState((start ?? p.volumes[0]).ml)
  const volume = p.volumes.find((v) => v.ml === ml) ?? p.volumes[0]
  return (
    <motion.article
      className="flex h-full flex-col"
      initial={eager ? false : { opacity: 0, y: 14 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      viewport={{ once: true, margin: '0px 0px -40px' }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <button className="group flex flex-1 flex-col text-left" onClick={() => onOpen(p.id)} type="button">
        <span className="flacon relative block w-full rounded-card">
          <img alt={`${p.brand} ${p.name}`} className="aspect-[4/5] w-full object-cover" height={800} loading={eager ? 'eager' : 'lazy'} onError={brokenPhoto} src={productPhoto(p)} width={640} />
        </span>
        <span className="mt-2.5 block text-[13px] leading-tight text-muted">{p.brand}</span>
        <span className="mt-0.5 block font-display text-[21px] leading-[1.08] text-balance">{p.name}</span>
        <span className="mt-1 mb-2.5 block text-[13px] leading-snug text-muted">{tags(p)}</span>
      </button>
      {p.gift ? (
        <p className="flex h-[46px] items-center justify-center rounded-[10px] bg-sand text-[14px]">{p.gift.label}</p>
      ) : (
        <VolumePicker onChange={setMl} value={volume.ml} volumes={p.volumes} />
      )}
      <p className="mt-2 mb-2 flex items-baseline justify-between gap-2">
        <Price className="text-[18px] font-semibold tracking-tight" value={volume.price} />
        {!p.gift && <span className="text-[13px] text-muted">{volumeLabel({ product: p, ml: volume.ml })}</span>}
      </p>
      <AddButton id={p.id} label={`${p.name}, ${volumeLabel({ product: p, ml: volume.ml })}`} ml={volume.ml} soldOut={p.soldOut} />
    </motion.article>
  )
}
