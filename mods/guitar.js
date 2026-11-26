// Гитара (DJ) — просто положи этот файл в папку mods рядом с лаунчером.
// Никакой сборки из исходников не нужно: код и песни грузятся с GitHub.
(() => {
  'use strict';
  try {
  if (window.__frGuitarMod) return;
  window.__frGuitarMod = true;

  const UP = 'https://raw.githubusercontent.com/Dm5Xia9/freakrating-dj/main/';
  const OUR = 'https://raw.githubusercontent.com/dhshfhd2-bot/FreakRating-Mod-Guitar/main/runtime/';
  const text = async (u) => (await fetch(u, { cache: 'force-cache' })).text();
  const binary = async (u) => (await fetch(u, { cache: 'force-cache' })).arrayBuffer();

  window.__freakDJHost = {
    libBase: UP + 'lib/',
    loadText: text,
    loadBinary: binary,
    listSongs: async () => {
      try {
        const manifest = JSON.parse(await text(UP + 'lib/sources.json'));
        return Object.entries(manifest).map(([file, path]) => ({ file, url: UP + 'lib/' + path }));
      } catch (e) {
        console.warn('[mod:guitar] список песен', e);
        return [];
      }
    },
    loadConverter: (() => {
      let p = null;
      return () => (p ||= text(UP + 'src/generated/gp-converter.js').then((code) => {
        (0, eval)(code + '\n;0');
      }));
    })(),
  };

  const boot = async () => {
    const hud = await text(OUR + 'dj-hud.js');
    (0, eval)(hud + '\n;0');
    for (let i = 0; i < 40 && !window.FreakDJ; i++) await new Promise((r) => setTimeout(r, 100));
    if (!window.FreakDJ) throw new Error('HUD не загрузился');
    await window.FreakDJ.start({
      loadText: text,
      loadBinary: binary,
      libBase: UP + 'lib/',
      hooks: window.FreakDJHooks,
      listSongs: window.__freakDJHost.listSongs,
      loadConverter: window.__freakDJHost.loadConverter,
    });
    const player = await text(OUR + 'guitar-player.js');
    (0, eval)(player + '\n;0');
    console.info('[mod:guitar] готов');
  };

  const start = () => setTimeout(() => boot().catch((e) => console.error('[mod:guitar]', e)), 1500);
  if (typeof requestIdleCallback === 'function') requestIdleCallback(start, { timeout: 30000 });
  else start();
  } catch (e) { console.error('[mod:guitar] TOP', e); }
})()
