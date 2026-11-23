# 03. Сосед у видео

Задача из [оглавления границы](README.md). Сосед у кисти и линии — [02](done/02-brush-line.md).

## Сейчас

- `PatternVideoService` берёт кадр источника так: `patternsService.pattern[this.sourcePatternId]`
- `ShaderVideoModule` для глубины берёт буфер так: `patternsService.pattern[patternId]`
- `VideoVolumeView` для глубины делает то же с `item.patternId`

Номер соседа уже записан в настройке видео. Картинка ищется в реестре.

## Сделать

Кадр источника и буферы глубины приходят аргументом. Эти три файла реестр не импортируют. Камера, файл и паттерн-источник на мониторе как раньше.

## Готово когда

`PatternVideoService`, `ShaderVideoModule` и `VideoVolumeView` не импортируют `patternsService`. Видео с паттерна и срез глубины на мониторе как раньше.
