# 19. Мелкие общие компоненты

**Статус: закрыт** (2026-11-23).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

126 ошибок в 24 файлах. Чаще всего: параметр без типа (44), у функции не выведен возврат (25), свойство без типа (14), неиспользуемый импорт или переменная (10).

Оставшиеся экраны вне больших групп: файл, поле числа, тултип, `CutShape`, `Params`, цвет, туториал, `AppControls`, `Layout`. Ошибки короткие, файлов много. Каждый файл кончается быстро, вместе это один заход. Кривая `BezierCurveRepeating_v03` сюда не входит, она в [24](../01-typecheck/24-repeat-svg-copies.md).

| Ошибок | Файл |
|-------:|------|
| 18 | `src/components/_shared/File/File.tsx` |
| 14 | `src/components/_shared/SVG.tsx` |
| 13 | `src/components/_shared/File/DragAndDrop/DragAndDrop.tsx` |
| 12 | `src/components/_shared/CutShape/CutShape.tsx` |
| 11 | `src/components/_shared/Tooltip.tsx` |
| 10 | `src/components/_shared/inputs/InputNumber.tsx` |
| 9 | `src/components/AppControls.tsx` |
| 7 | `src/components/_shared/inputs/InputText.tsx` |
| 6 | `src/components/_shared/Resizable/index.tsx` |
| 4 | `src/components/Test.tsx` |
| 4 | `src/components/_shared/Params.tsx` |
| 4 | `src/components/_shared/RedPointHelper/index.ts` |
| 2 | `src/components/_shared/File/helpers.ts` |
| 2 | `src/components/_shared/HoverHideable/HoverHideable.tsx` |
| 1 | `src/components/ColorPalette/index.tsx` |
| 1 | `src/components/Layout.tsx` |
| 1 | `src/components/Projects/ProjectsPanel.tsx` |
| 1 | `src/components/_shared/Color/ColorHSL.tsx` |
| 1 | `src/components/_shared/Color/ColorRGB.tsx` |
| 1 | `src/components/_shared/Color/index.tsx` |
| 1 | `src/components/tutorial/HelpTooltip.tsx` |
| 1 | `src/components/tutorial/tooltips/BrushSizeHelp.tsx` |
| 1 | `src/components/tutorial/tooltips/HotkeyHelp.tsx` |
| 1 | `src/components/tutorial/tooltips/SinHelp.tsx` |

## Сделать

В этих файлах было 125 ошибок (снимок писал 126). Прогон был 794, стал 669. `tsc` молчит на каждом файле из таблицы. Поле числа и выбор файла в браузере не проверял. Вёрстку панелей не двигал.

Где пропуск вместо падения:
- нет файла или содержимое не строка — картинка не грузится
- нет поля файла — выбранный файл не сбрасывается. Сброс пишет пустую строку, раньше null
- нет зоны сброса — события не вешаются
- нет обработчика сброса — файлы не принимаются
- нет svg — мышь не слушается
- нет числа в поле — значение не отдаётся
- нет холста или картинки — кривая не рисуется
- нет имени кривой — в стор не пишется
- нет имени параметра — значение не пишется
- нет точки старта у ресайза — высота не меняется
- нет текста подсказки — перевод не вызывается

## Готово когда

`tsc` молчит на каждом файле из таблицы. Поле числа и выбор файла работают.
