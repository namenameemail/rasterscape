# 06. Числовые кнопки и селекты

**Статус: закрыт** (2026-11-21).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

123 ошибок в 10 файлах. Чаще всего: неиспользуемый импорт или переменная (33), параметр без типа (28), у функции не выведен возврат (22), свойство без типа (10).

`ButtonNumber` и выпадающие селекты. Та же беда, что у простых кнопок: события без типа, плюс амплитуды волны и fxy рядом с числом. Одна ошибка в `ParaboloidAmplitude` — это отсутствие типов у модуля, её закрывает [01](01-typecheck-01-module-types.md).

| Ошибок | Файл |
|-------:|------|
| 49 | `src/components/_shared/buttons/complex/ButtonNumber/index.tsx` |
| 25 | `src/components/_shared/buttons/complex/SelectButtons/index.tsx` |
| 16 | `src/components/_shared/buttons/complex/SelectDrop/index.tsx` |
| 8 | `src/components/_shared/buttons/complex/ButtonNumber/types.ts` |
| 7 | `src/components/_shared/buttons/complex/ButtonNumber/ParaboloidAmplitude.tsx` |
| 6 | `src/components/_shared/buttons/complex/ButtonNumber/TimeDrawAmplitude.tsx` |
| 4 | `src/components/_shared/buttons/complex/ButtonNumber/FxyArrayAmplitude.tsx` |
| 3 | `src/components/_shared/buttons/complex/ButtonNumber/LoopAmplitude.tsx` |
| 3 | `src/components/_shared/buttons/complex/ButtonNumber/SinAmplitude.tsx` |
| 2 | `src/components/_shared/buttons/complex/ButtonNumber/NoiseAmplitude.tsx` |

## Сделать

1. На `ButtonNumber`, `SelectButtons`, `SelectDrop` подписаны события мыши, фокуса и клавиатуры и возврат обработчиков. Ссылки на кнопку и холст с типом. `ButtonNumber` остался классом.
2. Амплитуды (`Paraboloid`, `TimeDraw`, `FxyArray`, `Loop`, `Sin`, `Noise`) берут поля из общего типа. Неиспользуемые импорты убраны. Индекс амплитуды — ключ таблицы, не весь enum `FxyType`.
3. `any` на импорт модуля не писать. Поле `params` у амплитуды осталось `any`: у волны, fxy и глубины разная форма.

## Готово когда

`tsc` молчит на `buttons/complex`. Число на кнопке меняется, селект выбирает пункт.
