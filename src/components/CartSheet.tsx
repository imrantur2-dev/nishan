import { Minus, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { store } from '@/config/store'
import { money, orderUrl, volumeLabel } from '@/lib/order'
import { brokenPhoto, productPhoto } from '@/lib/photos'
import { useCart } from '@/store/cart'
import { Sheet } from './Sheet'

const FORM = 'nishan-form'
const savedForm = () => {
  const blank = { name: '', delivery: store.delivery[0].id, address: '' }
  try {
    return { ...blank, ...JSON.parse(sessionStorage.getItem(FORM) ?? '{}') } as typeof blank
  } catch {
    return blank
  }
}

export function CartSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const cart = useCart()
  const [form, setForm] = useState(savedForm)
  const [error, setError] = useState(false)
  const linkRef = useRef<HTMLAnchorElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const way = store.delivery.find((d) => d.id === form.delivery) ?? store.delivery[0]
  const empty = cart.lines.length === 0

  useEffect(() => {
    try {
      sessionStorage.setItem(FORM, JSON.stringify(form))
    } catch {
      /* хранилище закрыто: форма живёт до обновления страницы */
    }
  }, [form])

  const check = (e: { preventDefault: () => void }) => {
    if (form.name.trim()) return
    e.preventDefault()
    setError(true)
    nameRef.current?.focus()
  }

  return (
    <Sheet
      footer={
        empty ? (
          <button className="btn" onClick={() => onOpenChange(false)} type="button">
            Выбрать ароматы
          </button>
        ) : (
          <>
            <p className="mb-3 flex items-baseline justify-between">
              <span className="text-[15px]">Итого</span>
              <span className="text-[24px] font-semibold">{money(cart.total)}</span>
            </p>
            <a className="btn" href={orderUrl(cart.lines, form)} onClick={check} ref={linkRef} rel="noreferrer" target="_blank">
              Оформить заказ в WhatsApp
            </a>
          </>
        )
      }
      onOpenChange={onOpenChange}
      open={open}
      title="Ваша корзина"
    >
      <div className="px-5 pb-6">
        {empty ? (
          <p className="py-6 text-base text-muted">Здесь пока пусто. Добавьте пробник 5 мл, чтобы начать знакомство с ароматом.</p>
        ) : (
          <>
            <ul className="divide-y divide-gold/40">
              {cart.lines.map((l) => (
                <li className="flex gap-3 py-3.5 first:pt-1" key={`${l.product.id}-${l.ml}`}>
                  <img alt="" className="h-24 w-[76px] rounded-lg object-cover" onError={brokenPhoto} src={productPhoto(l.product)} />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[13px] text-muted">{l.product.brand}</p>
                      <p className="font-display text-[20px] leading-tight">{l.product.name}</p>
                      <p className="text-[14px] text-muted">{volumeLabel(l)}</p>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <div className="-ml-2 flex items-center">
                        <button aria-label={`Меньше: ${l.product.name}`} className="flex size-11 items-center justify-center" onClick={() => cart.change(l.product.id, l.ml, -1)} type="button">
                          <Minus className="size-4" />
                        </button>
                        <span className="w-6 text-center font-medium">{l.qty}</span>
                        <button aria-label={`Ещё: ${l.product.name}`} className="flex size-11 items-center justify-center" onClick={() => cart.change(l.product.id, l.ml, 1)} type="button">
                          <Plus className="size-4" />
                        </button>
                      </div>
                      <span className="font-semibold">{money(l.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <form
              className="space-y-3 border-t border-gold/60 pt-5"
              onSubmit={(e) => {
                e.preventDefault()
                linkRef.current?.click()
              }}
            >
              <label className="block">
                <span className="mb-1.5 block text-[15px] font-semibold">Ваше имя</span>
                <input
                  aria-describedby={error ? 'name-error' : undefined}
                  aria-invalid={error}
                  autoComplete="given-name"
                  className="field"
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value })
                    setError(false)
                  }}
                  ref={nameRef}
                  value={form.name}
                />
                {error && (
                  <span className="mt-1.5 block text-[14px] font-medium text-wine" id="name-error">
                    Напишите имя, чтобы мы знали, как к вам обращаться
                  </span>
                )}
              </label>
              <fieldset>
                <legend className="mb-1.5 text-[15px] font-semibold">Как получить</legend>
                <div className="divide-y divide-gold/40 rounded-xl border border-gold/60 bg-white">
                  {store.delivery.map((d) => (
                    <label className="flex min-h-14 items-center gap-3 px-4 py-2" key={d.id}>
                      <input checked={form.delivery === d.id} className="size-5 shrink-0 accent-wine" name="delivery" onChange={() => setForm({ ...form, delivery: d.id })} type="radio" />
                      <span>
                        <span className="block text-base leading-tight">{d.label}</span>
                        <span className="text-[13px] text-muted">{d.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {way.ask && (
                <label className="block">
                  <span className="sr-only">{way.ask}</span>
                  <input className="field" onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder={`${way.ask} (можно позже в чате)`} value={form.address} />
                </label>
              )}
              <button className="sr-only" tabIndex={-1} type="submit">
                Оформить
              </button>
            </form>
          </>
        )}
      </div>
    </Sheet>
  )
}
