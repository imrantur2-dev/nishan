import { motion } from 'motion/react'
import { useId } from 'react'
import type { Volume } from '@/data/catalog'
import { cn } from '@/lib/utils'

/** Переключатель объёма: плашка переезжает к выбранному варианту. */
export function VolumePicker({ volumes, value, onChange, large }: { volumes: Volume[]; value: number; onChange: (ml: number) => void; large?: boolean }) {
  const id = useId()
  return (
    <div aria-label="Объём, мл" className={cn('flex rounded-[10px] bg-sand p-[3px]', !large && volumes.length > 3 && 'max-[359px]:grid max-[359px]:grid-cols-2')} role="group">
      {volumes.map(({ ml }) => (
        <motion.button
          aria-label={`${ml} мл`}
          aria-pressed={ml === value}
          className={cn('relative flex-auto text-center whitespace-nowrap transition-colors', large ? 'h-12 text-base' : cn('h-10', volumes.length > 3 ? 'text-[12px] tracking-tight sm:text-[14px]' : 'text-[13px] sm:text-[14px]'), ml === value ? 'font-semibold text-paper' : 'text-ink')}
          key={ml}
          onClick={() => {
            onChange(ml)
            navigator.vibrate?.(8)
          }}
          type="button"
          whileTap={{ scale: 0.92 }}
        >
          {ml === value && <motion.span className="absolute inset-0 rounded-[8px] bg-wine" layoutId={id} transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }} />}
          <span className="relative">
            {ml}{'\u00A0'}мл
          </span>
        </motion.button>
      ))}
    </div>
  )
}
