import { store } from '@/config/store'
import type { Line } from '@/store/cart'

export const money = (n: number) => `${n.toLocaleString('ru-RU').replace(/\s/g, '\u00A0')}\u00A0₸`

export function plural(n: number, one: string, few: string, many: string) {
  const d = n % 10
  const h = n % 100
  if (d === 1 && h !== 11) return one
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many
}

const wa = (phone: string, text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
export const volumeLabel = (l: Pick<Line, 'product' | 'ml'>) => l.product.gift?.label ?? `${l.ml} мл`

export function orderUrl(lines: Line[], form: { name: string; delivery: string; address: string }) {
  const way = store.delivery.find((d) => d.id === form.delivery) ?? store.delivery[0]
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const text = [
    `Здравствуйте! Хочу оформить заказ в *${store.name}*`,
    '',
    ...lines.map((l, i) =>
      [`${i + 1}. *${l.product.brand}, ${l.product.name}*`, `    ${volumeLabel(l)} × ${l.qty} = ${money(l.price * l.qty)}`].join('\n'),
    ),
    '',
    `*Итого: ${money(total)}*`,
    '',
    `Имя: ${form.name.trim()}`,
    `Получение: ${way.label}${way.ask ? (form.address.trim() ? `, ${form.address.trim()}` : '') : `, ${way.hint}`}`,
  ].join('\n')
  return wa(store.orderWhatsapp, text)
}

export const stylistUrl = (about?: string) =>
  wa(
    store.stylistWhatsapp,
    about
      ? `Здравствуйте! Нужна консультация стилиста-парфюмера по аромату ${about}. Подойдёт ли он мне?`
      : 'Здравствуйте! Хочу собрать парфюмерный гардероб. Поможете подобрать ароматы?',
  )
