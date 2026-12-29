# Nishan Perfumes: витрина с заказом в WhatsApp

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # папка docs, её показывает GitHub Pages
npm run build:single   # dist-single/index.html, один файл
```

## Где что менять

- Ароматы, цены, объёмы, наличие, фото: Google Таблица, её номер в `src/config/store.ts` (`sheetId`). Сайт читает её сам, пересборка не нужна
- Плашки-подборки и запасной каталог на случай, если таблица недоступна: `src/data/catalog.ts`
- Как читается таблица: `src/data/sheet.ts`
- Критерии фильтра: `src/data/filters.ts`
- Адрес, телефоны, доставка: `src/config/store.ts`
- Цвета, шрифты, скругления: `src/index.css`, блок `@theme`
- Фото: `src/assets/photos/<id аромата>.webp`, вертикальные 4:5
- Текст заказа: `src/lib/order.ts`

## Перед запуском

1. Поставьте в таблице настоящие цены, объёмы и наличие.
2. Замените фото на снимки бутика (ссылкой в столбце «Фото»). Сейчас стоят фото брендов, магазинов и Unsplash: для запуска нужны свои или разрешение.
3. Проверьте номер `orderWhatsapp`: сейчас это +7 747 489 58 95.
4. Удалите `noindex` из `src/index.html` и строку «Демо-версия» в `src/App.tsx`.

После правок в коде: `npm run build`, затем отправьте изменения вместе с папкой `docs` и файлом `index.html` в корне: его создаёт сборка, руками не меняйте. Исходная страница: `src/index.html`.
