# 05. Экраны

**Статус: закрыт** (2026-11-23).

Задача из [оглавления границы](../README.md). Сосед у платформера — [04](04-platformer.md).

## Сейчас

Экран сам ищет сервис в реестре, хотя номер паттерна у него уже есть.

- `VideoTimeline` — `patternsService.pattern[patternId]?.videoService`
- `patternPreviewDraw.ts` — `patternsService.pattern[patternId]?.canvasService.buffer`
- `ProjectPatternPreviews.tsx` — список живых паттернов через `Object.keys(patternsService.pattern)`

## Сделать

Таймлайн получает `videoService` от панели видео. Список паттернов приходит из стейта, картинка — в `drawLivePatternPreview` аргументом. Эти три файла реестр не импортируют. `tsc` молчит.

На мониторе полоса файла на месте (`0:00`). В проектах у текущего проекта два превью с картинкой. Панель закрыл.
