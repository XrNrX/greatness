# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

"power" (on screen: "40 builder") is a single-page Warhammer 40,000 **10th Edition** army list builder, for players planning a matched-play list. Pick a faction, detachment and points limit, add units, watch the running total, and export or import the list as JSON. It is a fan project: it stores no Games Workshop rules text and links out to Wahapedia and Warhammer Community instead.

React 19, TypeScript and Vite 8, wrapped for Android with Capacitor 8. No router, state library, backend or tests.

## Commands

```
npm ci            # install the locked packages
npm run dev       # dev server at http://localhost:5173
npm run build     # type-check (tsc -b), then build to dist/
npm run lint      # ESLint
npm run preview   # serve the built dist/
npm run sync:wahapedia   # regenerate src/data/ from Wahapedia (needs internet)
```

### Android and iOS

Android needs Android Studio. After any web change, rebuild and copy it into the native project:

```
npm run build
npx cap sync android
npx cap open android     # then press Run in Android Studio
```

`capacitor.config.ts` holds the app ID (`com.stuartbell.builder`), name and `webDir` (`dist`). `android/` is committed, but its copied web assets and build output are git-ignored. The Android project was regenerated in December 2026 and has not yet been built or run.

**iOS is not set up**: there is no `@capacitor/ios` package or `ios/` folder. Adding it needs a Mac with Xcode.

## Structure

- `src/types.ts`: all shared types.
- `scripts/sync-wahapedia.mjs`: downloads the Wahapedia 10th Edition CSV export and writes both files below.
- `src/data/catalog.ts` (generated): factions, units and points.
- `src/data/rulesContext.ts` (generated): detachments, points presets and outbound rules links.
- `src/hooks/useArmyList.ts`: all list state, saving, import and export. `App.tsx` should change the list only through the functions it returns.
- `src/App.tsx`: the whole UI in one component. Search and role filter are local state there.
- `src/index.css`: colour and font variables. `src/App.css`: component styles.

### Army data

**Do not hand-edit `src/data/*.ts`**: the sync overwrites both files completely, including their types and helper functions. Change the templates in `scripts/sync-wahapedia.mjs` and run the sync again.

- 6 factions, listed in `APP_FACTIONS` in the script, which maps each app `id` to its Wahapedia name. Add a faction there. At the December 2026 sync: 727 units and 109 detachments, from an export Wahapedia last updated on 2026-06-13.
- `UnitDefinition`: `id` (faction ID plus a slug of the name, such as `astartes-captain`), `factionId`, `name`, `points`, `role` (`HQ`, `Battleline` or `Other`), `datasheetUrl`, and optional `maxPerArmy`. The script maps Wahapedia's "Characters" role to `HQ` and anything other than Battleline to `Other`.
- `points` is one flat price: the cheapest listed for the datasheet. No squad sizes, wargear or enhancements.
- `detachmentsByFaction` and `factionRulesHub` are keyed by faction `id`.
- Unit, faction and detachment IDs are stored in saved lists. If a name changes on Wahapedia, its ID changes and existing saves lose that unit.

### Saved data

One list is kept in `localStorage` under `wh40k-army-builder-v2` and saved on every change. `normalizeArmyState` validates both saved and imported data and also migrates the old `-v1` key. A new field on `ArmyListState` must be handled there and in `defaultState`.

## Known gaps

There are no TODO comments in the code; these were found by reading it.

Unfinished:
- Points are the cheapest size only, so larger squads are under-priced.
- The on-screen header still calls the points "Demo points".
- Only one list can be stored at a time.
- No army-building rules are checked. The code supports `maxPerArmy`, but the sync does not set it for any unit.
- `resetStorage` is returned by the hook but no button uses it.
- `RulesEdition` has one value, and the check for it in `normalizeArmyState` gives `'10th'` either way.
- `README.md` is still the Vite template. `src/assets/*` and `public/icons.svg` are unused.

Bugs:
- The sync reads `date` from `Last_update.csv`, but the column is `last_update`, so generated files are stamped with the day the sync ran, not the age of the data.
- Clearing a roster quantity box to type a new number removes the unit, because empty is read as 0.
- Changing faction, pressing Clear, or importing a file replaces the list with no confirmation or undo.
- Import accepts an unknown `factionId`, units from another faction, negative quantities, and quantities above `maxPerArmy`.
- Units no longer in the catalogue stay in the saved list but are hidden and not counted, with no message.
- Failure to save is ignored silently.

To check on a phone:
- Export uses a blob download link, which may not work in a phone web view.
- Fonts load from Google Fonts, so they fall back when offline.

## Conventions

- Two-space indent, single quotes, no semicolons, trailing commas in multi-line code.
- `type`, not `interface`; type-only imports use `import type` (required by `verbatimModuleSyntax`).
- Function declarations for components, hooks and module helpers; arrow functions for handlers. Named exports, except `App`.
- State updates are immutable and wrapped in `useCallback`; derived values use `useMemo`.
- Plain CSS with kebab-case class names and the variables in `index.css`; no CSS framework.
- Semantic, labelled HTML (`aria-label`, `aria-labelledby`, `.sr-only`). External links use `target="_blank" rel="noopener noreferrer"`.
- British spelling in on-screen text ("Armoury", "armour").
