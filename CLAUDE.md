# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

"power" (on screen: "Strike force roster") is a single-page Warhammer 40,000 **10th Edition** army list builder, for players planning a matched-play list. Pick a faction, detachment and points limit, add units, watch the running total, and export or import the list as JSON. It is a fan project: it stores no Games Workshop rules text and links out to Wahapedia and Warhammer Community instead.

React 19, TypeScript and Vite 8. No router, state library, backend or tests.

## Commands

```
npm ci            # install the locked packages
npm run dev       # dev server at http://localhost:5173
npm run build     # type-check (tsc -b), then build to dist/
npm run lint      # ESLint
npm run preview   # serve the built dist/
```

### Android and iOS

**Capacitor is not set up in this repository**: there are no `@capacitor/*` packages, no `capacitor.config.*`, and no `android/` or `ios/` folder, so there is currently no way to run it on a phone as an app. Update this section once it is added. Building for iOS needs a Mac with Xcode.

## Structure

- `src/types.ts`: all shared types.
- `src/data/catalog.ts`: factions, units and points.
- `src/data/rulesContext.ts`: detachments, points presets and outbound rules links.
- `src/hooks/useArmyList.ts`: all list state, saving, import and export. `App.tsx` should change the list only through the functions it returns.
- `src/App.tsx`: the whole UI in one component. Search and role filter are local state there.
- `src/index.css`: colour and font variables. `src/App.css`: component styles.

### Army data

Everything is hard-coded TypeScript, with 6 factions and 25 units. **The points are placeholders.**

- `UnitDefinition`: `id` (prefixed by faction, such as `sm-captain`), `factionId`, `name`, `points`, `role` (`HQ`, `Battleline` or `Other`), and optional `maxPerArmy` and `datasheetUrl`. One flat price per unit; no squad sizes, wargear or enhancements.
- `detachmentsByFaction` and `factionRulesHub` are keyed by faction `id`, so a new faction needs entries in both files.
- Unit, faction and detachment IDs are stored in saved lists. Renaming one breaks existing saves.

### Saved data

One list is kept in `localStorage` under `wh40k-army-builder-v2` and saved on every change. `normalizeArmyState` validates both saved and imported data and also migrates the old `-v1` key. A new field on `ArmyListState` must be handled there and in `defaultState`.

## Known gaps

There are no TODO comments in the code; these were found by reading it.

Unfinished:
- Units and points are demo data, and no unit sets `datasheetUrl`, so every unit's link opens the faction page.
- Only one list can be stored at a time.
- Apart from `maxPerArmy` (set only on the Monolith), no army-building rules are checked. The on-screen hint says datasheet caps are not enforced at all.
- `resetStorage` is returned by the hook but no button uses it.
- `RulesEdition` has one value, and the check for it in `normalizeArmyState` gives `'10th'` either way.
- `README.md` is still the Vite template. `src/assets/*` and `public/icons.svg` are unused.

Bugs:
- Clearing a roster quantity box to type a new number removes the unit, because empty is read as 0.
- Changing faction, pressing Clear, or importing a file replaces the list with no confirmation or undo.
- Import accepts an unknown `factionId`, units from another faction, negative quantities, and quantities above `maxPerArmy`.
- Units no longer in the catalogue stay in the saved list but are hidden and not counted, with no message.
- Failure to save is ignored silently.

To check when adding Capacitor:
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
