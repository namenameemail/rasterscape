# 01. Токены кнопки

**Статус: закрыт** (2026-11-27).

## Сейчас

Библиотека красит кнопку через переменные на классе `bbuutoonn`. Приложение всё ещё задаёт те же вещи свойствами: `background`, `color`, `width`, `font-size`, `outline`, иногда `border-color`.

Класс `bbuutoonn` и свои классы на той же кнопке (`button-select`, `video-toggle`) лежат в:

- `src/components/Pattern/VideoControls/videoControls.scss`
- `src/components/Pattern/Repeating/repeatingControls.scss`
- `src/components/ChangeF/Depth/depthChangeFunction.scss`
- `src/components/Pattern/VideoControls/VideoOffsetForm/styles.scss`

Начинать, когда приложение грузит CSS библиотеки с переменными: локальный алиас `BBUUTOONNSS_SRC` или версия новее `v1.1.0`.

## Сделать

1. Токены кнопки заменить на переменные: `--bb-button-bg`, `--bb-button-color`, `--bb-button-width`, `--bb-button-height`, `--bb-button-font-size`, `--bb-button-border-color`, `--bb-button-focus-outline`.
2. Ширину 140px у кнопок списка камер задать `--bb-button-width` на `.bbuutoonn-select-drop__items`. Класс не переименовывать.
3. `!important` у `border-color` снять, если рамка задаётся переменной.
4. Раскладку и поведение оставить свойствами: `display`, `align-items`, `position`, `padding`, `cursor`, `visibility`, вложенные `span` и `.button-number-value`.

## Готово когда

Панели выглядят как сейчас. Цвет, размер, шрифт, рамка и фокус кнопки заданы переменными.
