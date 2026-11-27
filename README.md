# Гитара / DJ

Основан на https://github.com/Dm5Xia9/freakrating-dj

## Все файлы мода

| Файл в репозитории | Куда ставить |
|---|---|
| `mods/guitar.js` | `FreakRating-Clean\mods\guitar.js` (простая установка) |
| `runtime/dj-hud.js`, `runtime/guitar-player.js` | не копируются — `guitar.js` скачивает их с GitHub |
| `client/dj/dj-hud.js`, `guitar-player.js`, `gp-converter.js`, `voice-hook.js` | полная сборка: папка `dj` клиента |
| `client/dj/lib/*.js`, `sources.json`, `sources/*` | полная сборка: библиотека песен |
| `client/src/main/dj.ts`, `dj-paths.ts` | полная сборка: `src/main/` |
| `client/src/main/main.ts` | IPC `fc:dj:init`, `fc:dj:source`, `fc:dj:songs`, `fc:dj:text`, `fc:dj:bytes` |
| `client/src/preload/preload.ts` | `DJ_START`, `setupDj()` |
| `client/sync-dj.mjs` | `scripts/sync-dj.mjs` |

## Установка

Простая: скачай `guitar.js` → положи в `mods` → `start.bat`.
Полная: скопируй содержимое `client\` в корень клиента и пересобери `npm run build`.
