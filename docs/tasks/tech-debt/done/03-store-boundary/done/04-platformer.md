# 04. Сосед у платформера

**Статус: закрыт** (2026-11-23).

Задача из [оглавления границы](../README.md). Сосед у видео — [03](03-video.md).

## Сейчас

`PlatformerRenderer.getPatternSourceCanvas` по номеру достаёт холст из реестра: `patternsService.pattern[patternId]`. Номер уже лежит в сервисе: `backgroundPatternId` и `playerPatternId`.

## Сделать

Номера фона и игрока лежат в `PatternPlatformerService`. Перед кадром он берёт холсты через `neighborCanvas` и передаёт их в `composite`. Если холст не привязан, по-прежнему берётся картинка из буфера. `PlatformerRenderer` реестр не импортирует. `tsc` молчит.

Игру на мониторе не запускал.
