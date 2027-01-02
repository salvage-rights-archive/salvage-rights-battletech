# BattleTech beside the other games

BattleTech is one app of several on the Salvage Rights site. Each has a folder of its own:

```
/salvage-rights/               Salvage Rights, the app that holds the games
/salvage-rights/battletech/    this app
```

What a game must have and what it must leave alone is written down in the main repository, in
[`docs/game-apps.md`](https://github.com/salvage-rights-archive/salvage-rights/blob/main/docs/game-apps.md). This page says how BattleTech does it.

- **Addresses** did not change when BattleTech got its own app: every page is still under `/battletech/`. Routes are written from the root of the
  site (`/battletech/classic/home`), so the router starts at the site's base and the build at the folder's (`packages/host/src/address.ts`).
  A link out of the folder is an ordinary link, never the router's.
- **Three pages moved** into the folder: `/about/host-a-table`, `/about/rights` and `/settings/stored`. The old addresses are `oldPages` in
  `module.json`, and Salvage Rights sends them on.
- **The build** goes to `dist/<edition>/battletech/`. `packages/host/vite/game-folder.ts` writes `module.json` and the offline worker, and puts a
  small front page and `404.html` above the folder, so a build also works as a site by itself. The browser tests use that.
- **Offline.** Nothing is kept on the device until a player adds BattleTech, here or in Salvage Rights. Adding registers this app's worker for the
  folder; that registration is what "added" means to both apps. The caches start with `sr-app:battletech:` (`packages/host/src/pwa.ts`).
- **An update downloads only what changed.** The worker lists each file with a hash of its bytes, and takes every file that is still the same from the
  version already on the device (`packages/host/vite/service-worker.ts`). The build writes an import map into `index.html` (`build.chunkImportMap`, an
  experimental option of Vite), so that one changed script does not rename the scripts that import it. The page's security policy names the map by
  its hash (`packages/host/vite/csp-plugin.ts`). A web worker's script cannot use the map: one that imports shared scripts would need another way.
- **Progress.** While the worker downloads, it tells `{ done, total }` in files, and `null` when it is over, on the `BroadcastChannel`
  `sr-app:battletech:progress`; this app and Salvage Rights show a bar with it. A download that sends nothing for 30 seconds is asked for again.
- **A version that was still waiting when the browser closed** is the only one the browser has the next time. It is sent `SKIP_WAITING` at once, because by
  itself it starts no sooner than a page of this folder is opened (`watchRegistration` in `packages/host/src/pwa.ts`).
- **Devices that had the old app**, from when BattleTech was part of Salvage Rights, get BattleTech added once without asking, unless the player had
  hidden it. Whichever app is opened first does it and sets `sr-moved:battletech` (`localStorage`).
- **Saved work** stays where it always was, in the database `salvage-rights:battletech`. The kept Dig Digests are in `salvage-rights:digests`.
  Backups are made in Salvage Rights, for every game at once; the Mordel key is never in one.
- **Settings.** The theme and the hidden BattleTech games are in the `settings` record of `salvage-rights:host`, as before. This app reads and writes
  that record and must keep the parts of it that belong to others.
- **Small choices** (`localStorage`) keep their old names, so nothing is lost. `localKeys` in `game-folder.ts` lists how they start. A new key starts
  with `sr-battletech-`, and goes on that list.
- **The table server** in `deploy/sites/worker.js` answers `/api/table` for the whole site.
