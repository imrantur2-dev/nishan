/**
 * Запасной каталог: виден, пока не загрузилась Google Таблица (src/data/sheet.ts).
 * Товары и цены меняются в таблице, а не здесь.
 * photo: имя файла из src/assets/photos без расширения (по умолчанию равно id).
 */
export interface Volume { ml: number; price: number }
export interface Product {
  id: string
  brand: string
  name: string
  /** Слова для поиска по-русски. */
  alias: string
  gender: 'her' | 'him' | 'uni'
  season: string[]
  character: string[]
  occasion: string[]
  about: string
  notes: { top: string[]; heart?: string[]; base: string[] }
  /** Шкалы от 1 до 5. */
  lasting: number
  sillage: number
  volumes: Volume[]
  gift?: { label: string; items: string[] }
  /** Ссылка на фото из таблицы. Без неё берётся файл из src/assets/photos с именем id. */
  photo?: string
  soldOut?: boolean
}

const v = (...pairs: [number, number][]): Volume[] => pairs.map(([ml, price]) => ({ ml, price }))

export const catalog: Product[] = [
  {
    id: 'baccarat-rouge-540', brand: 'Maison Francis Kurkdjian', name: 'Baccarat Rouge 540', alias: 'баккара руж 540 мезон франсис куркджан мфк mfk',
    gender: 'uni', season: ['winter', 'autumn'], character: ['sweet', 'oriental', 'sillage'], occasion: ['evening'],
    about: 'Прозрачная сладость жжёного сахара и тёплого дерева. Узнаётся с первого вдоха и долго держится на шарфе.',
    notes: { top: ['Шафран', 'Жасмин'], heart: ['Амбровое дерево', 'Амбра'], base: ['Пихтовая смола', 'Кедр'] },
    lasting: 5, sillage: 5, volumes: v([5, 19500], [10, 37000], [70, 189000]),
  },
  {
    id: 'delina', brand: 'Parfums de Marly', name: 'Delina', alias: 'делина парфюм де марли',
    gender: 'her', season: ['spring', 'summer'], character: ['floral', 'fruity', 'sillage'], occasion: ['day', 'evening'],
    about: 'Турецкая роза с кислинкой ревеня и личи. Женственный аромат, который подходит и к платью, и к белой рубашке.',
    notes: { top: ['Ревень', 'Личи', 'Бергамот'], heart: ['Турецкая роза', 'Пион'], base: ['Кашмеран', 'Кедр', 'Ветивер'] },
    lasting: 4, sillage: 4, volumes: v([5, 14500], [10, 27500], [75, 168000]),
  },
  {
    id: 'aventus', brand: 'Creed', name: 'Aventus', alias: 'крид авентус',
    gender: 'him', season: ['summer', 'spring'], character: ['fruity', 'woody', 'sillage'], occasion: ['day', 'evening'],
    about: 'Сочный ананас на дымной берёзе. Уверенный аромат для работы, встреч и важных дней.',
    notes: { top: ['Ананас', 'Бергамот', 'Чёрная смородина'], heart: ['Берёза', 'Пачули', 'Жасмин'], base: ['Мускус', 'Дубовый мох', 'Амбра'] },
    lasting: 4, sillage: 4, volumes: v([5, 17500], [10, 33500], [50, 142000], [100, 198000]),
  },
  {
    id: 'angels-share', brand: 'Kilian', name: 'Angels’ Share', alias: 'килиан ангел шер доля ангелов angels share',
    gender: 'uni', season: ['winter', 'autumn'], character: ['sweet', 'woody', 'sillage'], occasion: ['evening'],
    about: 'Коньяк, корица и пралине. Согревает как десерт после долгого ужина.',
    notes: { top: ['Коньяк'], heart: ['Корица', 'Бобы тонка', 'Дуб'], base: ['Пралине', 'Ваниль', 'Сандал'] },
    lasting: 4, sillage: 4, volumes: v([5, 18500], [10, 35500], [50, 146000]),
  },
  {
    id: 'gypsy-water', brand: 'Byredo', name: 'Gypsy Water', alias: 'байредо джипси вотер',
    gender: 'uni', season: ['spring', 'summer', 'autumn'], character: ['woody', 'fresh'], occasion: ['day'],
    about: 'Можжевельник, хвоя и мягкая ваниль. Близкий к коже аромат на каждый день.',
    notes: { top: ['Бергамот', 'Можжевельник', 'Перец'], heart: ['Сосновая хвоя', 'Ладан', 'Ирис'], base: ['Сандал', 'Ваниль', 'Амбра'] },
    lasting: 3, sillage: 2, volumes: v([5, 12500], [10, 23500], [50, 98000], [100, 139000]),
  },
  {
    id: 'oud-for-greatness', brand: 'Initio', name: 'Oud for Greatness', alias: 'инитио уд фор грейтнес',
    gender: 'uni', season: ['winter', 'autumn'], character: ['oriental', 'woody', 'sillage'], occasion: ['evening'],
    about: 'Уд, шафран и мускатный орех. Плотный вечерний аромат с заметным шлейфом.',
    notes: { top: ['Шафран', 'Мускатный орех', 'Лаванда'], heart: ['Уд'], base: ['Пачули', 'Мускус'] },
    lasting: 5, sillage: 5, volumes: v([5, 16500], [10, 31500], [90, 179000]),
  },
  {
    id: 'cedrat-boise', brand: 'Mancera', name: 'Cedrat Boise', alias: 'мансера седрат буаз',
    gender: 'uni', season: ['summer', 'spring'], character: ['fresh', 'fruity', 'woody'], occasion: ['day'],
    about: 'Яркий цитрон и смородина, а под ними сухое дерево и кожа. Бодрый и стойкий.',
    notes: { top: ['Сицилийский лимон', 'Чёрная смородина', 'Бергамот'], heart: ['Фрукты', 'Жасмин', 'Пачули'], base: ['Кедр', 'Кожа', 'Сандал'] },
    lasting: 4, sillage: 4, volumes: v([5, 6500], [10, 12000], [60, 52000], [120, 69000]),
  },
  {
    id: 'love-dont-be-shy', brand: 'Kilian', name: 'Love, don’t be shy', alias: 'килиан лав донт би шай',
    gender: 'her', season: ['winter', 'autumn'], character: ['sweet', 'floral', 'sillage'], occasion: ['evening'],
    about: 'Маршмеллоу и цветок апельсина. Нежная сладость для свиданий.',
    notes: { top: ['Нероли', 'Бергамот', 'Розовый перец'], heart: ['Цветок апельсина', 'Жимолость', 'Жасмин'], base: ['Маршмеллоу', 'Ваниль', 'Мускус'] },
    lasting: 4, sillage: 4, volumes: v([5, 18000], [10, 34500], [50, 142000]),
  },
  {
    id: 'box-winter', brand: 'Nishan', name: 'Аромабокс «Зима»', alias: 'набор подарок бокс зимний',
    gender: 'uni', season: ['winter'], character: ['sweet', 'oriental'], occasion: ['evening'],
    about: 'Четыре тёплых аромата по 5 мл: познакомиться с нишей, не покупая полный флакон.',
    notes: { top: ['Коньяк', 'Корица'], heart: ['Табак', 'Кофе'], base: ['Ваниль', 'Амбра'] },
    lasting: 4, sillage: 4, volumes: v([20, 54000]),
    gift: { label: '4 × 5 мл', items: ['Angels’ Share', 'Herod', 'Baccarat Rouge 540', 'Intense Café'] },
  },
  {
    id: 'layton', brand: 'Parfums de Marly', name: 'Layton', alias: 'лейтон парфюм де марли',
    gender: 'him', season: ['autumn', 'winter'], character: ['sweet', 'woody', 'sillage'], occasion: ['day', 'evening'],
    about: 'Яблоко и лаванда на ванильно-древесной базе. Легко носить и в офис, и вечером.',
    notes: { top: ['Яблоко', 'Лаванда', 'Бергамот'], heart: ['Герань', 'Фиалка', 'Жасмин'], base: ['Ваниль', 'Кардамон', 'Сандал'] },
    lasting: 4, sillage: 4, volumes: v([5, 12500], [10, 23500], [75, 128000], [125, 165000]),
  },
  {
    id: 'bal-dafrique', brand: 'Byredo', name: 'Bal d’Afrique', alias: 'байредо баль д африк бал дафрик',
    gender: 'uni', season: ['spring', 'summer'], character: ['floral', 'fresh', 'woody'], occasion: ['day'],
    about: 'Солнечные цитрусы, фиалка и тёплый ветивер. Лёгкий аромат с характером.',
    notes: { top: ['Бергамот', 'Лимон', 'Нероли'], heart: ['Фиалка', 'Цикламен', 'Жасмин'], base: ['Ветивер', 'Мускус', 'Кедр'] },
    lasting: 3, sillage: 3, volumes: v([5, 12500], [10, 23500], [50, 98000], [100, 139000]),
  },
  {
    id: 'african-leather', brand: 'Memo Paris', name: 'African Leather', alias: 'мемо африкан лезер кожа',
    gender: 'uni', season: ['autumn', 'winter'], character: ['leather', 'oriental', 'woody'], occasion: ['evening'],
    about: 'Кожа, кардамон и шафран. Сухой, пряный и благородный.',
    notes: { top: ['Бергамот', 'Кардамон', 'Шафран'], heart: ['Герань', 'Уд', 'Пачули'], base: ['Кожа', 'Ветивер', 'Мускус'] },
    lasting: 4, sillage: 4, volumes: v([5, 15500], [10, 29500], [75, 158000]),
  },
  {
    id: 'fleur-narcotique', brand: 'Ex Nihilo', name: 'Fleur Narcotique', alias: 'экс нихило флер наркотик',
    gender: 'her', season: ['spring', 'summer'], character: ['floral', 'fruity'], occasion: ['day'],
    about: 'Пион, личи и персик. Свежий букет, который остаётся чистым весь день.',
    notes: { top: ['Бергамот', 'Личи', 'Персик'], heart: ['Пион', 'Цветок апельсина', 'Жасмин'], base: ['Мускус', 'Мох', 'Древесные ноты'] },
    lasting: 4, sillage: 3, volumes: v([5, 15000], [10, 28500], [50, 112000], [100, 164000]),
  },
  {
    id: 'herod', brand: 'Parfums de Marly', name: 'Herod', alias: 'херод парфюм де марли табак',
    gender: 'him', season: ['winter', 'autumn'], character: ['sweet', 'woody'], occasion: ['evening'],
    about: 'Табачный лист, корица и ваниль. Тёплый аромат для холодных вечеров.',
    notes: { top: ['Корица', 'Перец'], heart: ['Табачный лист', 'Османтус', 'Ладан'], base: ['Ваниль', 'Кедр', 'Ветивер'] },
    lasting: 4, sillage: 3, volumes: v([5, 12500], [10, 23500], [75, 128000], [125, 165000]),
  },
  {
    id: 'set-date', brand: 'Nishan', name: 'Сет «Свидание»', alias: 'набор подарок сет свидание',
    gender: 'her', season: ['autumn', 'spring'], character: ['sweet', 'floral'], occasion: ['evening'],
    about: 'Три аромата по 10 мл для особенных вечеров. Удобно взять с собой в сумку.',
    notes: { top: ['Личи', 'Нероли'], heart: ['Роза', 'Жасмин'], base: ['Ваниль', 'Мускус'] },
    lasting: 4, sillage: 4, volumes: v([30, 76000]),
    gift: { label: '3 × 10 мл', items: ['Delina', 'Love, don’t be shy', 'Baccarat Rouge 540'] },
  },
  {
    id: 'silver-mountain-water', brand: 'Creed', name: 'Silver Mountain Water', alias: 'крид сильвер маунтин вотер',
    gender: 'uni', season: ['summer', 'spring'], character: ['fresh', 'fruity'], occasion: ['day'],
    about: 'Зелёный чай, смородина и ощущение холодного воздуха. Чистый аромат для жары.',
    notes: { top: ['Бергамот', 'Мандарин'], heart: ['Зелёный чай', 'Чёрная смородина'], base: ['Мускус', 'Сандал', 'Гальбанум'] },
    lasting: 3, sillage: 3, volumes: v([5, 16000], [10, 30500], [50, 132000], [100, 185000]),
  },
  {
    id: 'intense-cafe', brand: 'Montale', name: 'Intense Café', alias: 'монталь интенс кафе кофе',
    gender: 'uni', season: ['winter', 'autumn'], character: ['sweet', 'floral', 'sillage'], occasion: ['day', 'evening'],
    about: 'Кофе с ванилью и розой. Уютный гурманский аромат с большим шлейфом.',
    notes: { top: ['Цветочные ноты'], heart: ['Кофе', 'Роза'], base: ['Ваниль', 'Амбра', 'Белый мускус'] },
    lasting: 5, sillage: 4, volumes: v([5, 6000], [10, 11000], [50, 48000], [100, 64000]),
  },
  {
    id: 'black-pepper-amber', brand: 'Zielinski & Rozen', name: 'Black Pepper & Amber, Neroli', alias: 'зелински розен чёрный перец амбра нероли',
    gender: 'uni', season: ['autumn', 'winter'], character: ['oriental', 'woody'], occasion: ['day'],
    about: 'Чёрный перец, нероли и тёплая амбра. Лаконичный и немного дерзкий.',
    notes: { top: ['Чёрный перец'], heart: ['Нероли'], base: ['Амбра'] },
    lasting: 3, sillage: 3, volumes: v([5, 6500], [10, 12500], [50, 47000], [100, 68000]),
  },
  {
    id: 'instant-crush', brand: 'Mancera', name: 'Instant Crush', alias: 'мансера инстант краш',
    gender: 'her', season: ['autumn', 'spring'], character: ['sweet', 'floral', 'sillage'], occasion: ['evening'],
    about: 'Шафран, роза и ваниль. Сладкий аромат с искрой, который замечают.',
    notes: { top: ['Шафран', 'Имбирь', 'Мандарин'], heart: ['Роза', 'Жасмин', 'Амбра'], base: ['Ваниль', 'Сандал', 'Белый мускус'] },
    lasting: 4, sillage: 4, volumes: v([5, 6500], [10, 12000], [60, 52000], [120, 69000]),
  },
  {
    id: 'vetiver-lemon', brand: 'Zielinski & Rozen', name: 'Vetiver & Lemon, Bergamot', alias: 'зелински розен ветивер лимон бергамот',
    gender: 'uni', season: ['summer', 'spring'], character: ['fresh', 'woody'], occasion: ['day'],
    about: 'Лимон, бергамот и сухая зелень ветивера. Как свежая льняная рубашка.',
    notes: { top: ['Лимон', 'Бергамот'], base: ['Ветивер'] },
    lasting: 3, sillage: 2, volumes: v([5, 6500], [10, 12500], [50, 47000], [100, 68000]),
  },
]

/** Плашки-подборки внутри сетки. after: после какого по счёту товара стоит плашка. */
export interface Edit {
  id: string; after: number; wide: boolean; title: string; text: string; photo: string
  pick: Partial<Record<string, string[]>>
}
export const edits: Edit[] = [
  { id: 'winter', after: 2, wide: true, title: 'Ароматы на зиму', text: 'Коньяк, табак, ваниль и тёплая амбра', photo: 'winter', pick: { season: ['winter'] } },
  { id: 'date', after: 5, wide: false, title: 'Топ для свиданий', text: 'Сладкие и шлейфовые, на вечер', photo: 'date', pick: { occasion: ['evening'], character: ['sweet'] } },
  { id: 'decant', after: 10, wide: true, title: 'Сеты по 10 мл', text: 'Начните с распива, а флакон выберете потом', photo: 'decant', pick: { format: ['decant'] } },
  { id: 'summer', after: 14, wide: false, title: 'Когда жарко', text: 'Цитрусы, чай, зелень', photo: 'summer', pick: { season: ['summer'], character: ['fresh'] } },
]
