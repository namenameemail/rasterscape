# 03. Сосед у видео

**Статус: закрыт** (2026-11-23).

Задача из [оглавления границы](../README.md). Сосед у кисти и линии — [02](02-brush-line.md).

## Сейчас

- `PatternVideoService` берёт кадр источника так: `patternsService.pattern[this.sourcePatternId]`
- `ShaderVideoModule` для глубины берёт буфер так: `patternsService.pattern[patternId]`
- `VideoVolumeView` для глубины делает то же с `item.patternId`

Номер соседа уже записан в настройке видео. Картинка ищется в реестре.

## Сделать

Кадр источника приходит в `pushSourceFrame` аргументом. Буферы глубины приходят в `ShaderVideoModule.updateFuncParams` и в `VideoVolumeView.setDepthCut`. Ищет их `PatternVideoService` через `neighborPattern.ts`. Эти три файла реестр не импортируют. Камера, файл и паттерн-источник на мониторе как раньше. `tsc` молчит.

Камеру и срез глубины на мониторе не открывал.
