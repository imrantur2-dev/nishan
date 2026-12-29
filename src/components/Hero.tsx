import { MapPin, Search, X } from 'lucide-react'
import { store } from '@/config/store'
import { photo } from '@/lib/photos'

export function Hero({ query, onQuery }: { query: string; onQuery: (q: string) => void }) {
  return (
    <header className="relative bg-wine text-paper">
      <div className="relative h-[212px] overflow-hidden sm:h-[300px]">
        <img alt="" className="absolute inset-0 size-full object-cover object-[50%_100%] sm:left-auto sm:w-[64%] sm:object-[50%_70%] sm:[mask-image:linear-gradient(90deg,transparent,#000_9%)]" fetchPriority="high" src={photo('hero')} />
        <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-wine-deep/80 to-transparent sm:hidden" />
        <div className="relative mx-auto flex max-w-7xl items-start justify-between gap-3 px-4 sm:flex-col sm:gap-5 pt-3 sm:px-6 sm:pt-6">
          <div>
            <h1>
              <img alt={store.name} className="w-[158px] sm:w-[330px]" height={260} src={photo('logo')} width={980} />
            </h1>
            <p className="mt-1.5 text-[13px] whitespace-nowrap max-[350px]:text-[12px] sm:mt-3 sm:text-base">{store.slogan}</p>
          </div>
          <a
            aria-label={`Бутик на карте: ${store.address}`}
            className="-mt-1 -mr-2 flex size-11 shrink-0 items-center justify-center gap-2 rounded-full sm:mr-0 sm:w-auto sm:border sm:border-gold sm:px-4"
            href={`https://yandex.kz/maps/?text=${encodeURIComponent(`${store.city}, ${store.address}`)}`}
            rel="noreferrer"
            target="_blank"
          >
            <MapPin className="size-5" strokeWidth={1.6} />
            <span className="hidden text-sm sm:inline">{store.address}</span>
          </a>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-2xl translate-y-1/2 px-4">
        <label className="flex h-13 items-center gap-3 rounded-full border border-gold bg-paper pr-1 pl-5 text-ink shadow-[0_6px_18px_rgb(86_2_18/0.16)] focus-within:border-wine">
          <Search aria-hidden className="size-5 shrink-0 text-wine" strokeWidth={1.8} />
          <span className="sr-only">Поиск по ароматам</span>
          <input
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
            enterKeyHint="search"
            id="search"
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            placeholder="Аромат, бренд или нота"
            type="search"
            value={query}
          />
          {query && (
            <button aria-label="Очистить поиск" className="flex size-11 items-center justify-center rounded-full" onClick={() => onQuery('')} type="button">
              <X className="size-5" />
            </button>
          )}
        </label>
      </div>
    </header>
  )
}
