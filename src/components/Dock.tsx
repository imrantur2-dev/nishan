import { Search, SlidersHorizontal } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { money, plural } from '@/lib/order'
import { useCart } from '@/store/cart'

/** Нижняя панель под большой палец: поиск, фильтры, корзина. */
export function Dock({ filters, onFilters, onSearch, onCart }: { filters: number; onFilters: () => void; onSearch: () => void; onCart: () => void }) {
  const { count, total } = useCart()
  const item = 'relative flex sm:hidden h-12 items-center justify-center gap-2 rounded-full px-4 text-[15px]'
  return (
    <motion.nav
      aria-label="Быстрые действия"
      className={`fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] items-center rounded-full border border-gold bg-paper p-1 shadow-[0_8px_28px_rgb(24_24_24/0.2)] ${count ? '' : 'sm:hidden'}`}
      layout
      style={{ borderRadius: 999 }}
      transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
    >
      <motion.button aria-label="Поиск" className={item} layout="position" onClick={onSearch} type="button">
        <Search className="size-5" strokeWidth={1.8} />
      </motion.button>
      <motion.button className={item} layout="position" onClick={onFilters} type="button">
        <SlidersHorizontal className="size-5" strokeWidth={1.8} />
        Фильтры
        {filters > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-wine text-[12px] font-medium text-paper">{filters}</span>}
      </motion.button>
      <AnimatePresence mode="popLayout">
        {count > 0 && (
          <motion.button
            animate={{ opacity: 1, scale: 1 }}
            aria-label={`Открыть корзину: ${count} ${plural(count, 'позиция', 'позиции', 'позиций')} на ${money(total)}`}
            className="flex h-12 items-center gap-2.5 rounded-full bg-wine pr-5 pl-2 font-semibold whitespace-nowrap text-paper"
            exit={{ opacity: 0, scale: 0.8 }}
            initial={{ opacity: 0, scale: 0.8 }}
            layout="position"
            onClick={onCart}
            type="button"
            whileTap={{ scale: 0.96 }}
          >
            <motion.span
              animate={{ scale: [1.3, 1] }}
              className="flex h-8 min-w-8 items-center justify-center rounded-full bg-paper px-1.5 text-[14px] text-wine"
              key={count}
            >
              {count}
            </motion.span>
            {money(total)}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
