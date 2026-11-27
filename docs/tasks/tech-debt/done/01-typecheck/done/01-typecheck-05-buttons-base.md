# 05. Кнопки без числа

**Статус: закрыт** (2026-11-21).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

116 ошибок в 6 файлах. Чаще всего: параметр без типа (39), у функции не выведен возврат (36), значение может быть пустым (7), модуль не находится (6).

Общие кнопки и кнопки с хоткеем: параметры событий и возврат обработчиков без типа. Это классовые компоненты. В функции их здесь не переписывать.

| Ошибок | Файл |
|-------:|------|
| 31 | `src/components/_shared/buttons/hotkeyed/ButtonNumberCF/index.tsx` |
| 31 | `src/components/_shared/buttons/simple/Button/index.tsx` |
| 18 | `src/components/_shared/buttons/hotkeyed/ButtonHK/index.tsx` |
| 15 | `src/components/_shared/buttons/simple/ButtonSelect/index.tsx` |
| 12 | `src/components/_shared/buttons/hotkeyed/CycledToggleHK/index.tsx` |
| 9 | `src/components/_shared/buttons/simple/CycledToggle/index.tsx` |

## Сделать

1. На `Button`, `ButtonSelect`, `CycledToggle` подписаны события мыши, фокуса и клавиатуры и возврат обработчиков.
2. То же на `ButtonHK`, `ButtonNumberCF`, `CycledToggleHK`. Импорт `store` заменён на путь из `src/store`: алиас есть у сборки, у `tsc` его нет.
3. Пустая ссылка на кнопку перед нажатием не зовёт метод. Хоткей по-прежнему вызывает `click`.

## Готово когда

`tsc` молчит на `buttons/simple` и `buttons/hotkeyed`. Кнопка с хоткеем по-прежнему жмёт действие.
