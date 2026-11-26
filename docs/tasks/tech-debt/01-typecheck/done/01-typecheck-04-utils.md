# 04. Утилиты

**Статус: закрыт** (2026-11-21).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

156 ошибок в 16 файлах. Чаще всего: параметр без типа (95), переменная без типа (12), неиспользуемый импорт или переменная (11), массив без типа элемента (8).

Функции геометрии, кривой и общих помощников объявлены без типов аргументов. Гуще всего `bezier.ts`: десятки параметров `x`/`y` без типа. `src/gl` сюда не входит, он уже проходит `tsc`.

| Ошибок | Файл |
|-------:|------|
| 69 | `src/utils/bezier.ts` |
| 32 | `src/utils/utils.ts` |
| 10 | `src/utils/canvas/helpers/imageData.ts` |
| 8 | `src/utils/path.ts` |
| 5 | `src/utils/draw.ts` |
| 4 | `src/utils/canvas/helpers/base.ts` |
| 4 | `src/utils/clipboard.ts` |
| 4 | `src/utils/geometry.ts` |
| 4 | `src/utils/mouse.ts` |
| 4 | `src/utils/vector3d.tsx` |
| 3 | `src/utils/offset.ts` |
| 3 | `src/utils/props.ts` |
| 3 | `src/utils/vector.tsx` |
| 1 | `src/utils/array.ts` |
| 1 | `src/utils/localStorage.ts` |
| 1 | `src/utils/state.ts` |

## Сделать

1. В `bezier.ts` точки, отступ и кривая подписаны. Нет контекста 2d — функция бросает ошибку.
2. В `utils.ts` и коротких файлах рядом аргументы подписаны: `path`, `geometry`, `vector`, `vector3d`, `draw`, `mouse`, `offset`, холст в `utils/canvas`.
3. `getNearestSegment` и `canvasToImageData` могут ничего не вернуть. `pathDataToString` может вернуть пустую строку пути. `any` туда не ставили.

## Готово когда

`tsc` молчит на `src/utils`. Вызовы из инструментов и повторов собираются с этими типами.
