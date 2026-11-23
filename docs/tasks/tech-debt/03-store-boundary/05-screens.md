# 05. Экраны

Задача из [оглавления границы](README.md). Сосед у платформера — [04](done/04-platformer.md).

## Сейчас

Экран сам ищет сервис в реестре, хотя номер паттерна у него уже есть.

- `VideoTimeline` — `patternsService.pattern[patternId]?.videoService`
- `patternPreviewDraw.ts` — `patternsService.pattern[patternId]?.canvasService.buffer`
- `ProjectPatternPreviews.tsx` — список живых паттернов через `Object.keys(patternsService.pattern)`

## Сделать

Таймлайн получает сервис видео снаружи. Превью получает картинку и список паттернов снаружи. Эти три файла реестр не импортируют. Таймлайн и превью проектов на экране как раньше.

## Готово когда

Таймлайн, `patternPreviewDraw.ts` и `ProjectPatternPreviews.tsx` не импортируют `patternsService`. Полоса видео и превью проектов на экране те же.
