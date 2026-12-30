# Salvage Rights: BattleTech

The BattleTech app of [Salvage Rights](https://github.com/salvage-rights-archive/salvage-rights): unofficial tools for the BattleTech tabletop games.
Build Classic and Alpha Strike units, print record sheets, run AeroTech, Gothic, Aces and Succession Wars at the table, and read what fans made.

It is one of several game apps on the same site, and players add the ones they want. [`docs/game-app.md`](docs/game-app.md) says how it fits in.

## Running it

You need Node.js 26 (22.22 and 24 also work). The repository pins it for Volta in `package.json` and for nvm and
fnm in `.nvmrc`, so a Node version manager picks the right one for you.

```
git submodule update --init
npm ci
npm run dev
npm run check
```

`npm run dev` opens at `http://localhost:5173/salvage-rights/battletech/`.

The type check runs on TypeScript 7 (the `typescript-7` package). TypeScript 6 is also installed, because the lint
tooling does not support version 7 yet; it can go when that changes.

## Print files and line art

Two more repositories hold what is too large to go offline with the app:
[salvage-rights-print-files](https://github.com/salvage-rights-archive/salvage-rights-print-files) has the 3D print files of fan units, and
[salvage-rights-line-art](https://github.com/salvage-rights-archive/salvage-rights-line-art) has our ink drawings, full size and small. The app
links to both and keeps the small drawings.

## The Dig Digests

What we dug out of old fan sites (armories and their record sheets, author bays, site write-ups) is not part of the app.
It is in a repository of its own, [salvage-rights-dig-digests](https://github.com/salvage-rights-archive/salvage-rights-dig-digests),
and the app fetches one part when somebody opens it. When the reader moves on, the app asks whether to keep a copy on the
device. Settings, "Stored copies" lists the copies and removes them. The `digests/` submodule is the same repository: only
the tests read it, so the app never needs it to run.

## The games

These games work today:

- **Classic BattleTech**: build, check and print 'Mechs (BattleMechs, IndustrialMechs, OmniMechs and the other 'Mech
  layouts), combat and support vehicles, ProtoMechs, battle armor and conventional infantry, with Battle Value and
  C-bill cost. You pick the rules edition, rules level, tech base and year, and each rules finding cites the rulebook
  page it comes from.
- **Alpha Strike**: unit cards, forces and formations, conversion from a Classic design, printing, play aids and a
  table tracker.
- **Aces**: unit and command cards, automated opponents, games at the table and campaigns.
- **AeroTech**: fighters, small craft and large craft in three rules editions, with record sheets.
- **Gothic**: 'Mechs, Abomination units, forces, a tracker for play and a rules reference.
- **Succession Wars**: a war-room game over eighteen Inner Sphere worlds, with resource points and two players.

Everything you make is saved on your device (the app works offline once you add it, apart from the Dig Digests you have not kept) and can be exported to a file and
imported back.

Classic BattleTech, Alpha Strike, the MechWarrior RPG and Succession Wars each have a **shared table**: one player
starts a table, reads out a five-character code, and both players take their turns from their own device. A table is
kept on the site's server, so it needs the hosted site and a connection. Everything else stays on your device. You can also import a design from [mordel.net](https://www.mordel.net/) by its number or address,
using your own Mordel key; the key stays on your device and is sent only to mordel.net.

The live check against mordel.net is `npm run mordel:smoke`. It reads a test key from `.env.mordel` in the repository
root (one line, `MORDEL_API_KEY=...`). That file is git-ignored and must never be committed. No other test calls
mordel.net; the browser tests answer its requests with a made-up unit.

Credits: the import uses the mordel.net API built by MordelBlacknight, and each imported design is credited, in the
editor and in saved files, to the mordel.net member who made it.

## Tests

`npm run check` runs the type check, lint, the unit tests and the edition checks, and builds the shipped edition
(`free`). It does not run the browser tests.

`npm run check:quick` is the check for a single change: the type check, lint on the changed files, the unit tests that
import a changed file, the edition checks and the build. A push to `main` runs it (`.github/workflows/check.yml`)
against the last commit that passed. A new version number alone does not make it run everything. The whole unit suite and the browser tests run once a day in
`.github/workflows/nightly.yml`, and by hand when a change is major (`npm run major-change` says so; `npm run
check:ship` picks the right check). See `AGENTS.md`, "Tests".

- `npm run test:e2e` builds the `dev` and `free` editions, serves each the way GitHub Pages does and runs the
  Playwright specs in `packages/host/e2e/` in Chromium (the shell, every game's flows, and axe scans in both
  themes). The first time, run `npx playwright install chromium`.
- `npm run test:e2e:all` also runs Firefox and WebKit. It needs `npx playwright install` first.
- `npm run e2e:changed` runs only the specs mapped to the files you changed (plus the shell smoke test).

On Windows, `npm test` works from any path. Calling `npx vitest` directly, or an editor's Vitest extension, can still
fail with "failed to find the current suite" when the folder was opened with a lowercase drive letter (`c:\...`). The
fix is to open it as `C:\...`.

## Editions

An edition is a list of families built into the app (`editions/edition.<id>.json`), written to `dist/<id>/battletech/`.

| Edition | Contains | Used for |
| --- | --- | --- |
| `free` | BattleTech | What players get |
| `dev` | BattleTech, a small test family and the card reader's test page | Development and the browser tests; not published |

Build one with `npm run build:free` or `npm run build:dev`.

## Putting a version live

A push here publishes nothing. Players get a version once the main app names it:

1. Raise `version` in `packages/family-battletech/package.json`, commit it, push it and wait for the check.
2. Put that version and the full id of the commit in the BattleTech entry of `site.config.json` in `salvage-rights`, and push that. Its deploy builds
   this app from that commit with `npm run build:free`.

Going back a version is the same entry with the older version and commit.

## Security and privacy

The app has no accounts. What you make stays in your browser's storage. The one exception is a shared table: to keep
two devices at one table, its state is stored on the site's server under a five-character code, and a device's seat
token stays in that tab. Anyone with the code can join a table, so share it only with the other player. The
built pages carry a Content Security Policy (`packages/host/vite/csp-plugin.ts`) that allows only the site's own
files, pictures you load yourself, and requests to mordel.net when you ask for an import. To report a security
problem, open an [issue](https://github.com/salvage-rights-archive/salvage-rights/issues) without the details and we
will arrange a private way to send them.

## Packages and licenses

The app frame around the games is Apache-2.0, copyright © 2026 **Salvage Rights Archive Team**. Each package keeps its own license. See [`LICENSING.md`](LICENSING.md) for the component map and the third-party rules.

| Package | License |
| --- | --- |
| `packages/shared` | Apache-2.0 |
| `packages/host` | Apache-2.0 |
| `packages/family-example` | Apache-2.0 |
| `packages/family-battletech` | GPL-3.0-or-later |
| Third-party material | Its own license, recorded in [`THIRD_PARTY.md`](THIRD_PARTY.md) |

Every build includes `packages/family-battletech`, so the app as a whole is under the GNU General Public License, version 3 or later.

## Credits

The app frame is © 2026 **Salvage Rights Archive Team**, under Apache-2.0.

These tools are built with AI assistance.

## Artwork

Some pictures in the app were generated with AI image tools. The Images page (About, then Images) lists each one, where
it appears, the tool it was made with and its prompt. If you are an artist, or hold the rights to a piece, and can let us
use it legally, we would be glad to show it and credit you. To offer a piece, start a thread in
[Discussions](https://github.com/salvage-rights-archive/salvage-rights/discussions) or open an
[issue](https://github.com/salvage-rights-archive/salvage-rights/issues).
