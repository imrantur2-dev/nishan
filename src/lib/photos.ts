import type { Product } from '@/data/catalog'

const files = import.meta.glob<string>('../assets/photos/*.webp', { eager: true, import: 'default' })
export const photo = (id: string) => files[`../assets/photos/${id}.webp`]
/** Фото товара: ссылка из таблицы, иначе файл с сайта, иначе эмблема бутика. */
export const brokenPhoto = (e: { currentTarget: HTMLImageElement }) => {
  const spare = photo('emblem')
  if (!e.currentTarget.src.endsWith(spare.replace(/^\.+/, ''))) e.currentTarget.src = spare
}
export const productPhoto = (p: Product) => p.photo ?? photo(p.id) ?? photo('emblem')
