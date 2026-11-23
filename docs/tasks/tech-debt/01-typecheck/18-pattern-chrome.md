# 18. Каркас паттерна

Группа из [оглавления typecheck](README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

110 ошибок в 10 файлах. Чаще всего: у функции не выведен возврат (34), параметр без типа (19), неиспользуемый импорт или переменная (19), в функцию пришёл не тот тип (14).

Оболочка паттерна: `Pattern/index.tsx` и панели вращения, истории, маски, блюра, платформера, список паттернов. У оболочки методы класса без выведенного возврата. Панели короче: неиспользуемые имена и пропы. Повторы, видео и комната сюда не входят.

| Ошибок | Файл |
|-------:|------|
| 32 | `src/components/Pattern/index.tsx` |
| 20 | `src/components/Pattern/Rotating/RotatingControls.tsx` |
| 16 | `src/components/PatternsSelect.tsx` |
| 10 | `src/components/Patterns.tsx` |
| 9 | `src/components/Pattern/SelectionControls.tsx` |
| 7 | `src/components/Pattern/HistoryControls.tsx` |
| 6 | `src/components/Pattern/Blur/BlurControls.tsx` |
| 5 | `src/components/Pattern/Mask/MaskControls.tsx` |
| 3 | `src/components/PatternNavigationBar.tsx` |
| 2 | `src/components/Pattern/Platformer/PlatformerControls.tsx` |

## Сделать

1. В `Pattern/index.tsx` подписать возврат методов и пропы слота. Логику показа монитора не трогать.
2. Панели (`Rotating`, `Selection`, `History`, `Blur`, `Mask`, `Platformer`) и `Patterns` / `PatternsSelect` — убрать лишнее, пропы взять из стейта паттерна.
3. Класс оболочки не переписывать.

## Готово когда

`tsc` молчит на этих файлах. Переключение паттерна и панели справа работают.
