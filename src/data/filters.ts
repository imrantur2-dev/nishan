/** Критерии каталога. color: цвет точки, он же используется в шкалах аромата. */
export type GroupId = 'gender' | 'season' | 'character' | 'occasion' | 'format'
export interface Option { id: string; label: string; short?: string; color?: string }

export const options: Record<GroupId, Option[]> = {
  gender: [
    { id: 'her', label: 'Для неё' },
    { id: 'him', label: 'Для него' },
    { id: 'uni', label: 'Унисекс' },
  ],
  season: [
    { id: 'winter', label: 'Зимние', short: 'Зима', color: '#8A3B1E' },
    { id: 'summer', label: 'Летние', short: 'Лето', color: '#C9B83C' },
    { id: 'autumn', label: 'Осенние', short: 'Осень', color: '#B87333' },
    { id: 'spring', label: 'Весенние', short: 'Весна', color: '#DB96A2' },
  ],
  character: [
    { id: 'sweet', label: 'Сладкие и гурманские', short: 'Сладкий', color: '#C98A4B' },
    { id: 'fresh', label: 'Свежие и чистые', short: 'Свежий', color: '#8FB7B3' },
    { id: 'woody', label: 'Древесные и дымные', short: 'Древесный', color: '#7A5A3C' },
    { id: 'oriental', label: 'Восточные и удовые', short: 'Восточный', color: '#7B2230' },
    { id: 'floral', label: 'Цветочные', short: 'Цветочный', color: '#DB96A2' },
    { id: 'fruity', label: 'Фруктовые', short: 'Фруктовый', color: '#D9694A' },
    { id: 'leather', label: 'Кожаные', short: 'Кожаный', color: '#4E3022' },
    { id: 'sillage', label: 'Шлейфовые', short: 'Шлейфовый', color: '#C5A059' },
  ],
  occasion: [
    { id: 'day', label: 'На каждый день' },
    { id: 'evening', label: 'Вечерние / На выход' },
  ],
  format: [
    { id: 'decant', label: 'Распив 5–10 мл' },
    { id: 'full', label: 'Полноразмерные флаконы' },
    { id: 'gift', label: 'Аромабоксы / Подарки' },
  ],
}

/** Как критерии сгруппированы на экране. */
export const sections: { title: string; tab: string; groups: GroupId[] }[] = [
  { title: 'Для кого', tab: 'Для кого', groups: ['gender'] },
  { title: 'Сезонность', tab: 'Сезон', groups: ['season'] },
  { title: 'Характер и ноты', tab: 'Характер и ноты', groups: ['character'] },
  { title: 'Повод и формат', tab: 'Повод и формат', groups: ['occasion', 'format'] },
]

export const find = (g: GroupId, id: string) => options[g].find((o) => o.id === id)
