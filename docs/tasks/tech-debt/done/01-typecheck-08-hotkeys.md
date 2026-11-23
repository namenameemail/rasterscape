# 08. Хоткеи

**Статус: закрыт** (2026-11-21).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

156 ошибок в 12 файлах. Чаще всего: параметр без типа (72), у функции не выведен возврат (30), неиспользуемый импорт или переменная (24), в функцию пришёл не тот тип (9).

Экраны назначения клавиш. Обработчики `onKey` и поля события без типа. Одинаковый приём во всех двенадцати файлах: подписать событие клавиатуры и проп кнопки.

| Ошибок | Файл |
|-------:|------|
| 41 | `src/components/Hotkeys/GlobalHotkeysTriggers/GlobalHotkeysTriggers.tsx` |
| 25 | `src/components/Hotkeys/simple/KeyInput.tsx` |
| 20 | `src/components/Hotkeys/ButtonHotkeyInputs/ButtonHotkeyInputs.tsx` |
| 18 | `src/components/Hotkeys/HotkeysPanel/ButtonHotkeyKeyInput.tsx` |
| 16 | `src/components/Hotkeys/ButtonHotkeyInputs/ButtonHotkeyTrigger.tsx` |
| 11 | `src/components/Hotkeys/GlobalHotkeysTriggers/AppHotkeyTrigger.tsx` |
| 9 | `src/components/Hotkeys/simple/KeyTrigger.tsx` |
| 6 | `src/components/Hotkeys/HotkeysPanel/HotkeysPanel.tsx` |
| 5 | `src/components/Hotkeys/HotkeysPanel/ButtonHotkeyListItem.tsx` |
| 3 | `src/components/Hotkeys/HotkeysPanel/ButtonHotkeyKeyForm.tsx` |
| 1 | `src/components/Hotkeys/HotkeysPanel/GlobalHotkeysInfo.tsx` |
| 1 | `src/components/Hotkeys/index.tsx` |

## Сделать

События клавиатуры и пропы кнопок подписаны. `as` нет. Стор не перестраивался: пустая клавиша и сброс подсветки так и остаются `null`.

`tsc` молчит на `src/components/Hotkeys`.

## Готово когда

`tsc` молчит на `src/components/Hotkeys`. Назначенная клавиша срабатывает.
