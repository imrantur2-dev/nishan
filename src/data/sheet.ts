import { useSyncExternalStore } from 'react'
import { store } from '@/config/store'
import { photo } from '@/lib/photos'
import { catalog as builtIn, type Product, type Volume } from './catalog'
import { type GroupId, options } from './filters'

/**
 * Каталог из Google Таблицы (лист «Каталог», первый в файле).
 * Столбцы ищутся по заголовкам, поэтому их можно переставлять.
 * Не загрузилось: остаётся последняя удачная копия или запасной каталог.
 */
const KEY = `nishan-catalog-${store.sheetId}`
const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim()
const number = (s: string) => Number(s.replace(/[.,]00?(?=\D*$)/, '').replace(/\D/g, '')) || 0
const list = (s: string) => s.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean)

export function parseCsv(text: string) {
  const rows: string[][] = [['']]
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    const row = rows[rows.length - 1]
    if (quoted) {
      if (c !== '"') row[row.length - 1] += c
      else if (text[i + 1] === '"') row[row.length - 1] += text[++i]
      else quoted = false
    } else if (c === '"') quoted = true
    else if (c === ',') row.push('')
    else if (c === '\n') rows.push([''])
    else if (c !== '\r') row[row.length - 1] += c
  }
  return rows
}

/** В названиях бывают запятые, поэтому состав набора делится точкой с запятой. */
const items = (s: string) => (s.includes(';') ? s.split(';').map((x) => x.trim()).filter(Boolean) : list(s))

const translit: Record<string, string> = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' }
const slug = (s: string) =>
  norm(s).replace(/[а-я]/g, (c) => translit[c] ?? '').normalize('NFD').replace(/[\u0300-\u036f’'`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Порядок сохраняется: первый сезон и характер показаны в карточке. */
const ids = (g: GroupId, s: string) =>
  list(s).flatMap((word) => options[g].filter((o) => [o.label, o.short ?? o.label].map(norm).includes(norm(word))).map((o) => o.id))

/** Ссылка на файл Google Диска превращается в ссылку на саму картинку. */
const photoUrl = (s: string) => {
  const drive = s.match(/drive\.google\.com\/.*?(?:\/d\/|[?&]id=)([\w-]{20,})/)
  if (drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1000`
  return /^https:\/\//.test(s) ? s : undefined
}

export function toProducts(rows: string[][]): Product[] {
  const at = rows.findIndex((r) => r.some((c) => norm(c) === 'название'))
  if (at < 0) return []
  const head = rows[at].map(norm)
  const used = new Set<string>()
  return rows.slice(at + 1).flatMap((row): Product[] => {
    const get = (title: string) => row[head.indexOf(norm(title))]?.trim() ?? ''
    const status = norm(get('Статус'))
    const name = get('Название')
    if (!name || status === 'скрыт') return []
    const volumes: Volume[] = [
      { ml: 5, price: number(get('Цена 5 мл')) },
      { ml: 10, price: number(get('Цена 10 мл')) },
      { ml: number(get('Флакон, мл')), price: number(get('Цена флакона')) },
      { ml: number(get('Большой флакон, мл')), price: number(get('Цена большого')) },
    ]
      .filter((v, i, all) => v.ml && v.price && all.findIndex((x) => x.ml === v.ml && x.price) === i)
      .sort((a, b) => a.ml - b.ml)
    if (!volumes.length) return []

    const file = get('Фото').replace(/\.webp$/, '')
    const own = file !== '' && photo(file) !== undefined
    const base = own ? file : slug(name) || 'aromat'
    let id = base
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`
    used.add(id)

    const heart = list(get('Ноты сердца'))
    const set = get('Набор')
    const scale = (s: string) => Math.min(5, Math.max(1, number(s) || 3))
    return [
      {
        id, name, volumes,
        brand: get('Бренд'),
        alias: get('Слова для поиска'),
        gender: (ids('gender', get('Для кого'))[0] ?? 'uni') as Product['gender'],
        season: ids('season', get('Сезон')),
        character: ids('character', get('Характер')),
        occasion: ids('occasion', get('Повод')),
        about: get('Описание'),
        notes: { top: list(get('Верхние ноты')), ...(heart.length && { heart }), base: list(get('Базовые ноты')) },
        lasting: scale(get('Стойкость 1–5')),
        sillage: scale(get('Шлейф 1–5')),
        photo: own ? (id === file ? undefined : photo(file)) : photoUrl(file),
        soldOut: status === 'нет в наличии' || undefined,
        ...(set && { gift: { label: set, items: items(get('Что в наборе')) } }),
      },
    ]
  })
}

const saved = (): Product[] | null => {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return Array.isArray(p) && p.length ? p : null
  } catch {
    return null
  }
}

let products = (store.sheetId && saved()) || builtIn
let loadedAt = 0
const listeners = new Set<() => void>()

async function load() {
  if (!store.sheetId || Date.now() - loadedAt < 60_000) return
  loadedAt = Date.now()
  try {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${store.sheetId}/export?format=csv&t=${loadedAt}`)
    if (!r.ok) throw new Error(String(r.status))
    const next = toProducts(parseCsv(await r.text()))
    if (!next.length || JSON.stringify(next) === JSON.stringify(products)) return
    products = next
    listeners.forEach((f) => f())
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    loadedAt = 0 // попробуем снова, когда вкладку откроют
  }
}
load()
document.addEventListener('visibilitychange', () => !document.hidden && load())

const subscribe = (f: () => void) => {
  listeners.add(f)
  return () => listeners.delete(f)
}
export const useProducts = () => useSyncExternalStore(subscribe, () => products)
