import { MotionConfig } from 'motion/react'
import { useRef, useState } from 'react'
import { CartSheet } from '@/components/CartSheet'
import { Dock } from '@/components/Dock'
import { FilterBar } from '@/components/FilterBar'
import { FilterSheet } from '@/components/FilterSheet'
import { Grid } from '@/components/Grid'
import { Hero } from '@/components/Hero'
import { ProductSheet } from '@/components/ProductSheet'
import { store } from '@/config/store'
import { useCatalog } from '@/hooks/useCatalog'
import { useRoute } from '@/hooks/useRoute'
import { photo } from '@/lib/photos'
import { plural, stylistUrl } from '@/lib/order'
import { CartProvider } from '@/store/cart'

export default function App() {
  const catalog = useCatalog()
  const route = useRoute()
  const [panel, setPanel] = useState<'filters' | 'cart' | null>(null)
  const top = useRef<HTMLDivElement>(null)
  const n = catalog.list.length
  const showResults = () => setTimeout(() => top.current?.scrollIntoView(), 380) // после закрытия шторки

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <p className="bg-ink px-4 pt-[max(0.4rem,env(safe-area-inset-top))] pb-1.5 text-center text-[13px] text-paper">Демо-концепт, не официальный сайт бутика</p>
        <Hero onQuery={catalog.setQuery} query={catalog.query} />
        <main>
          <FilterBar catalog={catalog} onFilters={() => setPanel('filters')} />
          <section aria-label="Каталог" className="mx-auto max-w-7xl scroll-mt-14 px-4 pb-14 sm:px-6" ref={top}>
            <div className="flex h-9 items-center justify-between text-[14px]">
              <p aria-live="polite" className="text-muted">
                {catalog.clean ? 'В каталоге' : 'Найдено'} {n} {plural(n, 'аромат', 'аромата', 'ароматов')}
              </p>
              {!catalog.clean && (
                <button className="h-11 font-medium text-wine underline decoration-gold underline-offset-4" onClick={catalog.reset} type="button">
                  Сбросить всё
                </button>
              )}
            </div>
            {n === 0 && (
              <div className="pt-4 pb-8">
                <h2 className="font-display text-[28px] leading-tight">{catalog.query.trim() ? `По запросу «${catalog.query.trim()}» ничего нет` : 'Такого сочетания пока нет'}</h2>
                <p className="mt-2 max-w-md text-base text-muted">Измените запрос или уберите один из критериев. Стилист подскажет, что есть в бутике.</p>
              </div>
            )}
            <Grid
              catalog={catalog}
              onEdit={(e) => {
                catalog.apply(e.pick)
                top.current?.scrollIntoView()
              }}
              onOpen={route.open}
            />
          </section>
        </main>
        <footer className="border-t border-gold bg-sand">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 pt-8 pb-28 sm:grid-cols-2 sm:px-6">
            <div>
              <img alt={store.name} className="size-24" height={320} loading="lazy" src={photo('emblem')} width={320} />
              <p className="mt-3 text-base">
                {store.city}, {store.address}
              </p>
              <a className="flex min-h-11 w-fit items-center text-base font-medium text-wine" href={`https://wa.me/${store.phone.replace(/\D/g, '')}`} rel="noreferrer" target="_blank">
                {store.phone}
              </a>
            </div>
            <div className="sm:text-right">
              <p className="text-[14px] leading-relaxed text-muted">Демо-версия. Цены и наличие показаны для примера, фотографии принадлежат брендам и авторам.</p>
              <a className="inline-flex min-h-11 items-center text-[15px] font-medium text-wine underline decoration-gold underline-offset-4" href={stylistUrl()} rel="noreferrer" target="_blank">
                Подобрать аромат со стилистом
              </a>
            </div>
          </div>
        </footer>
        <Dock
          filters={catalog.active}
          onCart={() => setPanel('cart')}
          onFilters={() => setPanel('filters')}
          onSearch={() => {
            const input = document.getElementById('search')
            input?.focus({ preventScroll: true })
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
        <FilterSheet catalog={catalog} onShow={showResults} onOpenChange={(o) => setPanel(o ? 'filters' : null)} open={panel === 'filters'} />
        <CartSheet onOpenChange={(o) => setPanel(o ? 'cart' : null)} open={panel === 'cart'} />
        <ProductSheet id={route.id} onClose={route.close} onOpen={route.open} />
      </CartProvider>
    </MotionConfig>
  )
}
