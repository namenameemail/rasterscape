# 06. Экраны к современному виду

**Статус: закрыт** (2026-11-28).

Задача из [оглавления техдолга](../README.md).

## Сейчас

Часть экранов — классы. Несколько файлов длиннее 500 строк. На драге точки повтора и в других местах остался `console.log`.

Поле файла и зона бросания файла тоже классы. Их забирает [файл и бросание](../../bbuutoonnss/05-file-drop.md), здесь их не переписывать.

`serviceWorker.ts` и предупреждение профайлера не трогать: это не отладка экрана.

## Классы

Переписать на функцию. Поведение экрана то же.

| Строк | Файл |
|------:|------|
| 660 | `src/components/Pattern/VideoControls/index.tsx` |
| 583 | `src/components/_shared/Canvas/index.tsx` |
| 580 | `src/components/Area/Selection/index.tsx` |
| 536 | `src/components/_shared/buttons/complex/ButtonNumber/index.tsx` |
| 480 | `src/components/Pattern/index.tsx` |
| 316 | `src/components/Tools/Line.tsx` |
| 301 | `src/components/Pattern/Platformer/PlatformerControls.tsx` |
| 268 | `src/components/_shared/Canvas/CanvasLight.tsx` |
| 245 | `src/components/ChangeF/Depth/DeepthCF.tsx` |
| 190 | `src/components/Pattern/Rotating/RotatingControls.tsx` |
| 188 | `src/components/Area/index.tsx` |
| 169 | `src/components/ChangeF/Fxy/index.tsx` |
| 155 | `src/components/ChangeF/Wave/index.tsx` |
| 155 | `src/components/Patterns.tsx` |
| 152 | `src/components/Tools/SelectTool.tsx` |
| 145 | `src/components/Pattern/Room/RoomControls.tsx` |
| 137 | `src/components/ChangeF/Fxy/Sis2.tsx` |
| 127 | `src/components/ChangeF/Fxy/Sq.tsx` |
| 122 | `src/components/Hotkeys/GlobalHotkeysTriggers/AppHotkeyTrigger.tsx` |
| 117 | `src/components/Hotkeys/simple/KeyTrigger.tsx` |
| 106 | `src/components/AppControls.tsx` |
| 98 | `src/components/ChangeF/Wave/types/Sin.tsx` |
| 97 | `src/components/Pattern/Blur/BlurControls.tsx` |
| 95 | `src/components/Pattern/SelectionControls.tsx` |
| 91 | `src/components/_shared/SVG.tsx` |
| 85 | `src/components/ChangeF/Fxy/Parab.tsx` |
| 81 | `src/components/ChangeF/Wave/types/Saw.tsx` |
| 73 | `src/components/ChangeF/Wave/types/Noise.tsx` |
| 69 | `src/components/Pattern/Mask/MaskControls.tsx` |
| 62 | `src/components/_shared/canvases/CanvasByDrawFunction.tsx` |
| 55 | `src/components/_shared/Params.tsx` |
| 46 | `src/components/ColorPalette/index.tsx` |
| 23 | `src/components/_shared/Color/index.tsx` |
| 19 | `src/components/_shared/Color/ColorHSL.tsx` |
| 18 | `src/components/_shared/Color/ColorRGB.tsx` |
| 17 | `src/components/_shared/Color/ColorValue.tsx` |

## Длинные файлы на функциях

Разрезать. Экран снаружи тот же.

| Строк | Файл |
|------:|------|
| 698 | `src/components/Pattern/Repeating/BezierGrid/BezierGridRepeatsSVGUI.tsx` |
| 695 | `src/components/Pattern/VideoControls/VideoOffsetForm/index.tsx` |
| 622 | `src/components/Pattern/Repeating/FlatGrid/FlatGridRepeatsSVGUI.tsx` |
| 597 | `src/components/_shared/SVG/BezierCurveRepeating_v03.tsx` |

Длинные классы из первой таблицы тоже резать, когда перевод на функцию всё ещё оставляет файл длиннее 500 строк: видео, холст, выделение, числовая кнопка.

## Логи

Убрать вызовы. Закомментированные не считать.

| Файл | Что пишет |
|------|-----------|
| `Pattern/Repeating/FlatGrid/FlatGridRepeatsSVGUI.tsx` | `up up ---drag point`, `start drag point` |
| `Pattern/Repeating/BezierGrid/BezierGridRepeatsSVGUI.tsx` | то же |
| `_shared/SVG/BezierCurveRepeating_v03.tsx` | то же |
| `_shared/Canvas/index.tsx` | `enter` |
| `_shared/Canvas/Demonstration.tsx` | `played` |
| `_shared/canvases/WebWorkerCanvas.tsx` | переданный `log`, `22222` |
| `_shared/buttons/simple/CycledToggle/index.tsx` | `CLICK` |
| `Pattern/index.tsx` | `error` |
| `Layout.tsx` | событие |
| `ChangeF/Wave/types/Draw/types/Center.tsx` | параметры точки |
| `Pattern/Room/messages/index.tsx` | тип сообщения |
| `store/patterns/pattern/actions.ts` | `bindChannelPreview`, `unbindPreview` |
| `store/patterns/room/actions.ts` | сокет комнаты |
| `store/changeFunctions/actions.ts` | id функции |
| `store/patterns/_service/.../PatternVideoService/index.ts` | `getCapabilities` |
| `store/patterns/_service/.../ShaderVideoModule/index.ts` | не создался буфер |
| `store/patterns/_service/.../ShaderVideoModule/shadersUtils.ts` | лог шейдера |
| `utils/canvas/helpers/imageData.ts` | ошибка |
| `utils/localStorage.ts` | сохранённый стейт и ошибка |
| `utils/props.ts` | ключи пропсов |

## Готово когда

Класс из списка стал функцией. Файл длиннее 500 строк разрезан. Вызовов из таблицы логов нет. Драг точки повтора ничего не пишет в консоль. `tsc` молчит.
