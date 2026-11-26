# 15. Живые инструменты рисования

**Статус: закрыт** (2026-11-23).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

89 ошибок в 9 файлах. Чаще всего: этим значением нельзя индексировать объект (35), параметр без типа (25), такого поля нет (6), значение может быть пустым (4).

Классы в `CanvasEventsService/ToolsServices` и `PatternToolService`. Частая ошибка: режим или ключ, которым индексруют набор точек и курсоров, не входит в тип этого объекта. Это тот код, который рисует сейчас. Копию в `Area/Draw` не чинить.

| Ошибок | Файл |
|-------:|------|
| 23 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/lineSolid.tsx` |
| 17 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/lineSolidPattern.tsx` |
| 13 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/cursors.tsx` |
| 11 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/lineTrailingPattern.tsx` |
| 11 | `src/store/patterns/_service/patternServices/CanvasEventsService/index.ts` |
| 7 | `src/store/patterns/_service/patternServices/PatternToolService.ts` |
| 3 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/brushSelect.tsx` |
| 2 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/brushForm.tsx` |
| 2 | `src/store/patterns/_service/patternServices/CanvasEventsService/ToolsServices/brushPattern.tsx` |

## Сделать

Снято 89 ошибок. Было 1250, стало 1161. `tsc` молчит на `CanvasEventsService` и `PatternToolService`. Штрих на GPU не переносил. Кисть и линию в браузере не смотрел.

Точка без `id` пишется в ключ `"undefined"`, как и раньше при индексе по пустому `id`.

Где пропуск или другое значение вместо падения:
- повтор включён в конфиге, а параметров нет — линия рисуется не как плоская сетка
- нет плоской формы — этот кадр линии не дорисовывается
- нет холста копии — эта копия не рисуется
- нет цвета точки — берётся случайный
- паттерн линии не собрался — штрих чёрный
- нет поворота кисти — угол 0
- нет события у кисти-маски — сдвиг не запоминается
- нет монитора — штрих не начинается
- нет события кадра — в очередь кладётся `null`, позиция в стор не пишется

`ensureCpu` на ветке без буфера убран: до этой строки буфера уже нет, вызов не выполнялся. Неизвестный инструмент по-прежнему оставляет сервис пустым.

## Готово когда

`tsc` молчит на `CanvasEventsService` и `PatternToolService`. Кисть, линия и маска на мониторе оставляют штрих.
