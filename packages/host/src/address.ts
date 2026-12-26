/**
 * Two addresses on the site. BattleTech is served from a folder of its own (the build's `BASE_URL`), beside the other games; Salvage Rights, the app
 * that holds the games, is at the root. Addresses in the pages are written from the root ("/battletech/home"), as they were when BattleTech
 * was part of that app, so every old link still works.
 */
export const APP_BASE: string = import.meta.env.BASE_URL;
/** The root of the site. The build gives it (vite.config.mts); tests have none. */
export const SITE_BASE: string = (import.meta.env.SITE_BASE as string | undefined) ?? "/";
/** The Salvage Rights settings, where a backup of every game is made. */
export const SITE_SETTINGS = `${SITE_BASE}settings`;
