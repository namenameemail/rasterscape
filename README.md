# rasterscape

Редактор картинок в браузере. Рисунок — это паттерн: холст, на котором рисуешь кистью, линией, фигурой и выделением. Цвет, размер и координаты можно не задавать числом, а отдать функции — от времени, от точки на холсте или от кривой. Поверх паттерна есть видео, маска, повтор, объёмный срез и платформер. В проекте несколько паттернов, проект остаётся в браузере.

![rasterscape](docs/screenshot.jpg)

## Запуск

```sh
npm i
npm run dev
```

Откроется http://localhost:5173/. Сборка: `npm run build`.

## Библиотека кнопок

Кнопки и поля ввода — отдельная библиотека [bbuutoonnss](https://github.com/namenameemail/bbuutoonnss). `npm i` ставит её как обычную зависимость.

Чтобы править её вместе с редактором, склонируй её рядом и укажи путь в `.env.development.local`:

```sh
git clone git@github.com:namenameemail/bbuutoonnss.git ../bbuutoonnss
cd ../bbuutoonnss && npm i && cd -
echo 'BBUUTOONNSS_SRC=../bbuutoonnss' > .env.development.local
```

Тогда `npm run dev` берёт исходники библиотеки из этой папки и сразу показывает правки. `npm run build` и тесты всегда собираются с установленной версией.
