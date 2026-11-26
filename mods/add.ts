
// === МОД: ГИТАРА (DJ HUD) ===
// Сеть (семплы, alphaTab) — тоже через главный процесс: у страницы мира CORS закрыт.
// Страницу /world главный процесс определяет сам; на других страницах и при выключенном DJ вернёт null.

/** Запуск HUD в главном мире. Всё, что не клонируется (объект HUD), наружу не возвращаем. */
const DJ_START = `(async () => {
  const h = window.__freakDJHost
  if (!h || !window.FreakDJ) return
  const bin = async (u) => {
    const b = await h.loadBinary(u)
    return b instanceof ArrayBuffer ? b : new Uint8Array(b).buffer
  }
  await window.FreakDJ.start({
    loadText: h.loadText,
    loadBinary: bin,
    libBase: h.libBase,
    hooks: window.FreakDJHooks,
    listSongs: h.listSongs,
    loadConverter: async () => { await h.loadConverter(); return window.FreakDJConvert },
  })
})()`

function setupDj(): void {
  const init = ipcRenderer.sendSync("fc:dj:init") as { hook: string } | null
  if (!init) return

  const source = (name: "hud" | "player" | "converter") => ipcRenderer.invoke("fc:dj:source", name) as Promise<string | null>
  let converter: Promise<void> | null = null

  contextBridge.exposeInMainWorld(
    "__freakDJHost",
    Object.freeze({
      libBase: "freakdj://lib/",
      loadText: (url: string): Promise<string> => ipcRenderer.invoke("fc:dj:text", String(url)),
      loadBinary: async (url: string): Promise<ArrayBuffer> =>
        toArrayBuffer(await (ipcRenderer.invoke("fc:dj:bytes", String(url)) as Promise<Uint8Array>)),
      listSongs: (): Promise<Array<{ file: string; url: string }>> => ipcRenderer.invoke("fc:dj:songs"),
      // Конвертер GP: `var FreakDJConvert` становится глобальной переменной мира.
      loadConverter: (): Promise<void> =>
        (converter ||= source("converter").then(async (code) => {
          if (!code) throw new Error("конвертер недоступен")
          await webFrame.executeJavaScript(`${code}\n;0`)
        })),
    }),
  )

  // Перехват голоса — до кода игры, иначе отправитель микрофона уже создан и его не видно.
  void webFrame.executeJavaScript(`${init.hook}\n;0`).catch((err) => console.error("[FreakRating DJ] hook", err))

  const boot = async (): Promise<void> => {
    try {
      const hud = await source("hud")
      if (!hud) return
      await webFrame.executeJavaScript(`${hud}\n;0`)
      await webFrame.executeJavaScript(DJ_START)
    } catch (err) {
      console.error("[FreakRating DJ] HUD", err)
      return
    }
    try {
      const player = await source("player")
      if (!player) return
      // Игра на игровой гитаре (ноты, ритм-игра). Как в userscript: ставим, если ещё не стоит.
      await webFrame.executeJavaScript(`(async () => {
        if (window.guitarPlayer) return
        try {
          const __p = ${player}
          ;await __p
        } catch (e) { console.error('[FreakRating DJ] player', e) }
      })()`)
    } catch (err) {
      console.error("[FreakRating DJ] player", err)
    }
  }
  // HUD (131 КБ) и гитара — самые тяжёлые куски старта. Voice-hook уже стоит,
  // а остальное подключаем после того, как мир отрисовался. Если DJ нужен сразу —
  // window.__freakDJBoot() из консоли или по первому действию в DJ.
  let booted = false
  const startBoot = () => { if (!booted) { booted = true; void boot() } }
  ;(window as any).__freakDJBoot = startBoot
  const scheduleBoot = () => setTimeout(startBoot, 20000)
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", scheduleBoot, { once: true })
  else scheduleBoot()
}
try { setupDj() } catch (err) { console.error('[mod:guitar]', err) }
// === /МОД: ГИТАРА ===
