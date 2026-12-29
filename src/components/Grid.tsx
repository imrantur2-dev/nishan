import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Fragment } from 'react'
import { type Edit, edits } from '@/data/catalog'
import type { Catalog } from '@/hooks/useCatalog'
import { stylistUrl } from '@/lib/order'
import { photo } from '@/lib/photos'
import { cn } from '@/lib/utils'
import { ProductCard } from './ProductCard'

function EditTile({ edit, onPick }: { edit: Edit; onPick: () => void }) {
  return (
    <button
      className={cn('flacon group relative rounded-card text-left text-paper', edit.wide ? 'col-span-2 h-40 sm:h-auto sm:min-h-64' : 'h-full min-h-72')}
      onClick={onPick}
      type="button"
    >
      <img
        alt=""
        className={cn('absolute inset-0 size-full object-cover', edit.wide ? 'object-[50%_52%]' : 'object-center')}
        loading="lazy"
        src={photo(edit.photo)}
      />
      <span className={cn('absolute inset-0', edit.wide ? 'bg-gradient-to-r from-wine-deep via-wine-deep/75 to-transparent' : 'bg-gradient-to-t from-wine-deep via-wine-deep/45 via-45% to-transparent to-75%')} />
      <span className={cn('relative flex h-full flex-col p-4', edit.wide ? 'w-[62%] justify-center' : 'justify-end')}>
        <span className="font-display text-[27px] leading-[1.02] text-balance">{edit.title}</span>
        <span className="mt-1.5 text-[14px] leading-snug">{edit.text}</span>
      </span>
      <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-paper text-wine">
        <ArrowUpRight className="size-4.5" />
      </span>
    </button>
  )
}

function StylistTile() {
  return (
    <a className="col-span-2 flex flex-col justify-between gap-4 rounded-card bg-wine p-5 text-paper sm:min-h-64" href={stylistUrl()} rel="noreferrer" target="_blank">
      <span>
        <span className="block font-display text-[30px] leading-[1.02] text-balance">Ваш личный стилист-парфюмер</span>
        <span className="mt-2 block text-[15px] leading-snug">Расскажите, что носите и куда собираетесь. Составим индивидуальный парфюмерный гардероб.</span>
      </span>
      <span className="flex items-center gap-2 border-t border-gold/70 pt-3 text-[15px] font-medium">
        <MessageCircle className="size-5" strokeWidth={1.7} /> Написать стилисту
      </span>
    </a>
  )
}

export function Grid({ catalog, onOpen, onEdit }: { catalog: Catalog; onOpen: (id: string) => void; onEdit: (e: Edit) => void }) {
  const f = catalog.picked.format ?? []
  const size = f.includes('decant') ? 'decant' : f.includes('full') ? 'full' : undefined
  return (
    <div className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {catalog.list.map((p, i) => (
        <Fragment key={`${p.id}-${size ?? ''}`}>
          <ProductCard eager={i < 4} onOpen={onOpen} product={p} size={size} />
          {catalog.clean && edits.filter((e) => e.after === i + 1).map((e) => <EditTile edit={e} key={e.id} onPick={() => onEdit(e)} />)}
        </Fragment>
      ))}
      <StylistTile />
    </div>
  )
}
