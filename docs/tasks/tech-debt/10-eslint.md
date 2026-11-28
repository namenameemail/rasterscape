# 10. ESLint

Задача из [оглавления техдолга](README.md).

## Сейчас

Пакеты линта стоят, конфига нет. `npm run lint` зовёт ESLint 8 флагами шаблона Vite (`--ext`, `--max-warnings 0`) и не на чем работать.

Стоят `eslint` 8.57, `@typescript-eslint/*` 7, `eslint-plugin-react-hooks` 4, `eslint-plugin-react-refresh` 0.4. Свежие версии: ESLint 10.16, `typescript-eslint` 8.74, `eslint-plugin-react-hooks` 7.1, `eslint-plugin-react-refresh` 0.5.8. Они умеют ESLint 10. Конфиг у десятой версии только плоский, `eslint.config.js`.

В семи воркерах `public/workers/*.js` висит `eslint-disable-next-line no-restricted-globals`. Это комментарий со времён CRA, правила такого нет.

Типы уже проверяет `tsc -b` на сборке: `strict`, неиспользуемые имена, провал `switch`. Те же вещи в ESLint не дублировать.

## Сделать

1. Убрать семь комментариев `eslint-disable` в `public/workers`.
2. Поднять четыре пакета линта до версий выше. Скрипт `lint` переписать под плоский конфиг, без `--ext` и без `--max-warnings 0`.
3. Включить немного правил предупреждениями, не ошибками:
   - `react-hooks/rules-of-hooks`
   - `react-hooks/exhaustive-deps`
   - `react-refresh/only-export-components`
4. Прогнать `npm run lint`. Число предупреждений и по каким правилам они сыплются дописать сюда. Сами предупреждения в этой задаче не чинить.

## Прогон

`npx eslint --version` — 10.16.0. `npm run lint` закончился с кодом 0: 0 ошибок, 208 предупреждений в 84 файлах. Сами предупреждения не чинил.

| Правило | Сколько |
|---------|---------|
| `react-hooks/exhaustive-deps` | 124 |
| `react-refresh/only-export-components` | 84 |
| `react-hooks/rules-of-hooks` | 0 |

Больше всего зависимостей хуков в `VideoOffsetForm/index.tsx`: 51.

После правки `npm run lint` — 0 ошибок, 0 предупреждений. `npx tsc -b --pretty false` молчит.

## Готово когда

`npm run lint` проходит по ESLint 10 и печатает предупреждения, не падая из-за них. В этой задаче записано, сколько их и каких. Комментариев `no-restricted-globals` в воркерах нет. `tsc` молчит.
