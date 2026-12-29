import { Minus, Plus, Trash2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '@/store/cart'

/** Кнопка раскрывается в счётчик на месте. Поведение по мотивам KokonutUI cart-button. */
export function AddButton({ id, ml, label, large, soldOut }: { id: string; ml: number; label: string; large?: boolean; soldOut?: boolean }) {
  const cart = useCart()
  const qty = cart.qty(id, ml)
  const h = large ? 'h-13' : 'h-11'
  const step = `flex ${large ? 'w-14' : 'w-11'} h-full items-center justify-center rounded-full`
  if (soldOut) return <p className={`flex ${h} w-full items-center justify-center rounded-full border border-gold text-[14px] text-muted`}>Нет в наличии</p>
  return (
    <div className={`relative ${h} w-full overflow-hidden rounded-full bg-wine text-paper`}>
      <AnimatePresence initial={false} mode="popLayout">
        {qty === 0 ? (
          <motion.button
            animate={{ opacity: 1, y: 0 }}
            aria-label={`Добавить в корзину: ${label}`}
            className={`flex size-full items-center justify-center gap-1.5 font-medium transition-colors hover:bg-wine-deep ${large ? 'text-base' : 'text-[14px]'}`}
            exit={{ opacity: 0, y: -14 }}
            initial={{ opacity: 0, y: 14 }}
            key="add"
            onClick={() => cart.change(id, ml, 1)}
            transition={{ duration: 0.2 }}
            type="button"
            whileTap={{ scale: 0.97 }}
          >
            <Plus className="size-4" /> В корзину
          </motion.button>
        ) : (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="flex size-full items-center justify-between"
            exit={{ opacity: 0, y: 14 }}
            initial={{ opacity: 0, y: 14 }}
            key="step"
            transition={{ duration: 0.2 }}
          >
            <button aria-label={qty === 1 ? `Убрать: ${label}` : `Меньше: ${label}`} className={step} onClick={() => cart.change(id, ml, -1)} type="button">
              {qty === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}
            </button>
            <span aria-live="polite" className="text-[15px] font-semibold">
              {qty}
            </span>
            <button aria-label={`Ещё: ${label}`} className={step} onClick={() => cart.change(id, ml, 1)} type="button">
              <Plus className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
