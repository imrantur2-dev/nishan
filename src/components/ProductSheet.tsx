import { MessageCircle } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { type Product } from '@/data/catalog'
import { useProducts } from '@/data/sheet'
import { find } from '@/data/filters'
import { stylistUrl, volumeLabel } from '@/lib/order'
import { brokenPhoto, productPhoto } from '@/lib/photos'
import { AddButton } from './AddButton'
import { Price } from './Price'
import { tags } from './ProductCard'
import { Sheet } from './Sheet'
import { VolumePicker } from './VolumePicker'

const tiers = [
  { key: 'top', title: 'Верхние ноты', when: 'первые минуты', width: '52%' },
  { key: 'heart', title: 'Ноты сердца', when: 'через полчаса', width: '76%' },
  { key: 'base', title: 'Базовые ноты', when: 'до конца дня', width: '100%' },
] as const
const lasting = ['', 'Лёгкая', 'Умеренная', 'Средняя', 'Высокая', 'Очень высокая']
const sillage = ['', 'Интимный', 'Близко к коже', 'На расстоянии руки', 'Заметный', 'Очень яркий']

function Pyramid({ p }: { p: Product }) {
  const color = (i: number) => find('character', p.character[Math.min(i, p.character.length - 1)])?.color ?? '#C5A059'
  return (
    <ul className="space-y-4">
      {tiers.map((t, i) => {
        const notes = p.notes[t.key]
        return (
          notes && notes.length > 0 && (
            <li key={t.key}>
              <p className="flex items-baseline justify-between text-[14px]">
                <span className="font-medium">{t.title}</span>
                <span className="text-muted">{t.when}</span>
              </p>
              <motion.span
                aria-hidden
                className="mt-1.5 block h-2 origin-left rounded-full"
                initial={{ scaleX: 0 }}
                style={{ width: t.width, background: `linear-gradient(90deg, ${color(i)}, ${color(i + 1)})` }}
                transition={{ duration: 0.7, delay: 0.12 * i, ease: [0.2, 0.7, 0.2, 1] }}
                viewport={{ once: true }}
                whileInView={{ scaleX: 1 }}
              />
              <p className="mt-1.5 font-display text-[21px] leading-tight">{notes.join(', ')}</p>
            </li>
          )
        )
      })}
    </ul>
  )
}

function Scale({ title, value, words }: { title: string; value: number; words: string[] }) {
  return (
    <div className="flex-1">
      <p className="text-[14px] text-muted">{title}</p>
      <p className="text-[15px] font-medium">{words[value]}</p>
      <span aria-hidden className="mt-2 flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span className={`h-1.5 flex-1 rounded-full ${n <= value ? 'bg-wine' : 'bg-gold/35'}`} key={n} />
        ))}
      </span>
    </div>
  )
}

function Details({ p, onOpen }: { p: Product; onOpen: (id: string) => void }) {
  const similar = useProducts()
    .filter((x) => x.id !== p.id && !x.gift)
    .map((x) => ({ x, n: x.character.filter((c) => p.character.includes(c)).length * 2 + x.season.filter((s) => p.season.includes(s)).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 5)
  return (
    <>
      <img alt={`${p.brand} ${p.name}`} className="aspect-square w-full object-cover object-[50%_60%]" height={800} onError={brokenPhoto} src={productPhoto(p)} width={640} />
      <div className="space-y-6 px-5 pt-5 pb-7">
        <div>
          <p className="text-[15px] text-muted">{p.brand}</p>
          <h2 className="mt-0.5 font-display text-[36px] leading-none text-balance">{p.name}</h2>
          <p className="mt-2 text-[14px] text-muted">{tags(p)}</p>
          <p className="mt-3 text-base leading-relaxed text-pretty">{p.about}</p>
        </div>
        {p.gift && (
          <div className="border-t border-gold/60 pt-5">
            <h3 className="text-[15px] font-semibold">В наборе, {p.gift.label}</h3>
            <p className="mt-1 font-display text-[21px] leading-tight">{p.gift.items.join(', ')}</p>
          </div>
        )}
        {Object.values(p.notes).some((n) => n.length > 0) && (
          <div className="border-t border-gold/60 pt-5">
            <h3 className="mb-4 font-display text-[25px] leading-none">Как раскрывается</h3>
            <Pyramid p={p} />
          </div>
        )}
        <div className="flex gap-6 border-t border-gold/60 pt-5">
          <Scale title="Стойкость" value={p.lasting} words={lasting} />
          <Scale title="Шлейф" value={p.sillage} words={sillage} />
        </div>
        <a className="btn-line" href={stylistUrl(`${p.brand} ${p.name}`)} rel="noreferrer" target="_blank">
          <MessageCircle className="size-5 text-wine" strokeWidth={1.7} /> Спросить стилиста об аромате
        </a>
        <div className="border-t border-gold/60 pt-5">
          <h3 className="mb-3 font-display text-[25px] leading-none">Рядом по характеру</h3>
          <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5" data-vaul-no-drag>
            {similar.map(({ x }) => (
              <button className="w-32 shrink-0 snap-start scroll-ml-5 text-left" key={x.id} onClick={() => onOpen(x.id)} type="button">
                <span className="flacon relative block rounded-card">
                  <img alt="" className="aspect-square w-full object-cover object-[50%_65%]" loading="lazy" onError={brokenPhoto} src={productPhoto(x)} />
                </span>
                <span className="mt-2 block text-[12px] text-muted">{x.brand}</span>
                <span className="block font-display text-[17px] leading-tight">{x.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export function ProductSheet({ id, onClose, onOpen }: { id: string | null; onClose: () => void; onOpen: (id: string) => void }) {
  const catalog = useProducts()
  // данные остаются на месте, пока шторка уезжает вниз
  const [shown, setShown] = useState<Product>(catalog[0])
  const [ml, setMl] = useState(catalog[0].volumes[0].ml)
  useEffect(() => {
    const p = catalog.find((x) => x.id === id)
    if (!p) return
    setShown(p)
    setMl((now) => (p.id === shown.id && p.volumes.some((v) => v.ml === now) ? now : p.volumes[0].ml))
  }, [id, catalog])
  const volume = shown.volumes.find((v) => v.ml === ml) ?? shown.volumes[0]
  return (
    <Sheet
      bare
      footer={
        <div className="space-y-3">
          {!shown.gift && <VolumePicker large onChange={setMl} value={volume.ml} volumes={shown.volumes} />}
          <div className="flex items-center gap-4">
            <Price className="min-w-[112px] text-[22px] font-semibold" value={volume.price} />
            <AddButton id={shown.id} label={`${shown.name}, ${volumeLabel({ product: shown, ml: volume.ml })}`} large ml={volume.ml} soldOut={shown.soldOut} />
          </div>
        </div>
      }
      onOpenChange={(o) => !o && onClose()}
      open={id !== null}
      title={`${shown.brand} ${shown.name}`}
    >
      <Details key={shown.id} onOpen={onOpen} p={shown} />
    </Sheet>
  )
}
