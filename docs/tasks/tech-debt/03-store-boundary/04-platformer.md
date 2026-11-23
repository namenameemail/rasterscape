# 04. Сосед у платформера

Задача из [оглавления границы](README.md). Сосед у видео — [03](done/03-video.md).

## Сейчас

`PlatformerRenderer.getPatternSourceCanvas` по номеру достаёт холст из реестра: `patternsService.pattern[patternId]`. Номер уже лежит в сервисе: `backgroundPatternId` и `playerPatternId`.

## Сделать

Холст фона и холст игрока приходят снаружи. `PlatformerRenderer` реестр не импортирует. Игра на мониторе как раньше.

## Готово когда

`PlatformerRenderer` не импортирует `patternsService`. Фон и игрок на мониторе те же.
