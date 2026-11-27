# Гитара (DJ) для FreakRating

Основан на https://github.com/Dm5Xia9/freakrating-dj

## Файлы

| Файл | Куда положить |
|---|---|
| `mods/guitar.js` | **только этот файл** в папку `mods` рядом со `start.bat` |
| `runtime/dj-hud.js` | не копируется — мод скачивает его с GitHub |
| `runtime/guitar-player.js` | не копируется — мод скачивает его с GitHub |

Код HUD, проигрывателя, конвертера GP и песни мод берёт с GitHub автоматически (основной репозиторий `Dm5Xia9/freakrating-dj` и папка `runtime` этого репозитория).

## Установка

1. Скачай `mods/guitar.js`.
2. Положи в `FreakRating-Clean\mods\guitar.js`.
3. Запусти `start.bat`.

## Полная сборка из исходников (по желанию)

Файлы, которые отвечают за гитару внутри клиента:

- `dj/dj-hud.js`, `dj/guitar-player.js`, `dj/gp-converter.js`, `dj/voice-hook.js`, `dj/lib/*`
- `src/main/dj.ts`, `src/main/dj-paths.ts`
- `src/main/main.ts` → IPC `fc:dj:*`
- `src/preload/preload.ts` → `DJ_START`, `setupDj()`
- `scripts/sync-dj.mjs`

Чтобы убрать мод — удали `guitar.js` из папки `mods`.
