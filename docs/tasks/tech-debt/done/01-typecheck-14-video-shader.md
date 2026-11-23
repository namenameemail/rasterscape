# 14. Видео на шейдере

**Статус: закрыт** (2026-11-22).

Группа из [оглавления typecheck](../01-typecheck/README.md). Цифры на 20 ноября 2026, команда `tsc -p tsconfig.app.json --noEmit`.

## Сейчас

63 ошибок в 4 файлах. Чаще всего: поле класса нигде не заполняется (23), в функцию пришёл не тот тип (10), неиспользуемый импорт или переменная (8), параметр без типа (8).

`ShaderVideoModule` и фасад `PatternVideoService`. У класса поля объявлены и не заполнены в конструкторе (`TS2564`). Два js-файла `cuon-matrix` и `cuon-utils` без типов. Старый `Emcc` сюда не входит, он в [02](../done/01-typecheck-02-dead-files.md).

| Ошибок | Файл |
|-------:|------|
| 42 | `src/store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule/index.ts` |
| 10 | `src/store/patterns/_service/patternServices/PatternVideoService/index.ts` |
| 8 | `src/store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule/shadersUtils.ts` |
| 3 | `src/store/patterns/_service/patternServices/PatternVideoService/ShaderVideoModule/types.ts` |

## Сделать

Снято 62 ошибки (снимок писал 63). Было 1312, стало 1250. `tsc` молчит на `PatternVideoService`, кроме `EmccVideoModule_deprecated`. Эта папка удалена 23 ноября 2026.

Поля ширины, высоты, стопки, смещения и глубины заполнены теми же нулями и единицами, что и в стейте. `init` по-прежнему перезаписывает их до кадра. `gl`, холст и программа помечены как заполняемые в `initShader`.

`cuon-utils.d.ts` объявляет только `initShaders`. `cuon-matrix.d.ts` объявляет только `Matrix4.elements`, `setTranslate` и `rotate`.

Кадр по-прежнему кладётся в текстуру. Камеру и файл в браузере не смотрел.

Где пропуск вместо старого падения или записи пустого значения:
- нет объёма — кадр в стопку не кладётся
- нет текстуры кадра — `draw` ничего не рисует; обычный `updateImage` текстуру создаёт раньше
- чужое имя смещения не пишется
- нет типа среза — тип на шейдер не пишется
- параметры среза не того вида — uniform не пишутся
- шейдер или программа не создались — сборка останавливается, в GL больше не уходит null
- радиус блюра не число — блюр не применяется, как и раньше при `NaN`

## Готово когда

`tsc` молчит на `PatternVideoService`. Папка `EmccVideoModule_deprecated`, которую проверка тогда пропускала, удалена 23 ноября 2026. Картинка с камеры и с файла на паттерне живая.
