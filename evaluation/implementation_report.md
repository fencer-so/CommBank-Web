# CommBank Goal Tracker Frontend — Implementation Report

## 1. Summary of Changes

Implemented the Forage CommBank Goal Tracker frontend icon workflow across the existing React 17 + TypeScript + Redux Toolkit + styled-components codebase (`mnp210/CommBank-Web`, forked from `fencer-so/CommBank-Web`).

## 2. Files Modified and Created

### Modified
- `src/api/types.ts` — Added `icon?: string | null` to the `Goal` interface.
- `src/ui/components/TransparentButton.tsx` — Added `.attrs({ type: 'button' })` so icon trigger buttons never trigger form submission.
- `src/ui/pages/Main/goals/GoalCard.tsx` — Added prominent emoji `<Icon>` (`5.5rem`) rendered when `goal.icon` is non-empty, plus a neutral `<FallbackIcon>` (`data-testid="goal-icon-fallback"`) when `icon` is missing, `null`, or whitespace.
- `src/ui/features/goalmanager/GoalManager.tsx` — Integrated `AddIconButton`, `GoalIcon`, `EmojiPicker`, `emojiPickerIsOpen` and `icon` state, `Escape` / outside-click dismissal without selection, shared `commitGoalUpdate` helper preserving `name`, `targetDate`, `targetAmount`, `icon`, and existing fields across updates, and Redux `updateGoal` + `updateGoalApi` calls.
- `README.md` — Documented setup, scripts, Goal icon implementation, and persistence notes.

### Created
- `src/jest-globals.d.ts` — Minimal typed Jest global declarations (without `any`) so `tsc --noEmit` compiles test files without adding extra npm packages (`@types/jest`).
- `src/ui/pages/Main/goals/GoalCard.test.tsx` — Unit tests for valid icon display, missing/null/blank icon fallback, and modal opening on card click.
- `src/ui/components/EmojiPicker.test.tsx` — Unit test verifying Redux `selectMode` (`dark` / `light`), `showPreview={false}`, `showSkinTones={false}`, `color="primary"`, and `onClick` forwarding.
- `src/ui/features/goalmanager/GoalManager.test.tsx` — Unit tests for opening picker, selecting an icon, changing icons multiple times, preserving existing fields and newly selected icons across subsequent edits, closing without selection on `Escape`, non-submission inside `<form>`, and Redux theme updates.
- `evaluation/implementation_report.md` — This report.
- `evaluation/verification_report.md` — Requirement-by-requirement verification checklist.

## 3. Goal Model Changes

Updated `Goal` in `src/api/types.ts`:
- Added `icon?: string | null`.
- Preserves compatibility with API responses or existing goals that omit `icon` (`undefined`) or return `null`, as well as native Unicode emoji strings.

## 4. Goal Card Changes

Updated `GoalCard` in `src/ui/pages/Main/goals/GoalCard.tsx`:
- Validates `typeof goal.icon === 'string' && goal.icon.trim().length > 0`.
- Renders `<Icon>{goal.icon}</Icon>` (`font-size: 5.5rem`) matching the `ui.pdf` mockup when valid.
- Renders a subtle muted smile icon fallback (`<FallbackIcon aria-label="No goal icon" data-testid="goal-icon-fallback">`) when no valid icon exists.
- Keeps existing click handling (`setContentRedux`, `setTypeRedux('Goal')`, `setIsOpenRedux(true)`) and responsive card layout intact.

## 5. Emoji Picker Implementation

Reviewed `src/ui/components/EmojiPicker.tsx` (already present in the repository):
- Imports `BaseEmoji` and `Picker` from `emoji-mart` (`3.0.1`) and `'emoji-mart/css/emoji-mart.css'`.
- Reads theme mode from Redux `useAppSelector(selectMode)`.
- Passes `theme={theme}`, `showPreview={false}`, `showSkinTones={false}`, `color="primary"`, and `onClick={props.onClick}` with signature `(emoji: BaseEmoji, event: React.MouseEvent) => void`.

## 6. Goal Manager Integration

Updated `src/ui/features/goalmanager/GoalManager.tsx`:
- Uses `useState<string | null>(null)` for `icon` and `useState(false)` for `emojiPickerIsOpen`, synced from `props.goal` and Redux `selectGoalsMap`.
- Displays `AddIconButton` when no valid icon is set and `GoalIcon` when an icon exists.
- Clicking `AddIconButton` or `GoalIcon` stops propagation and toggles `emojiPickerIsOpen`.
- Clicking inside `GoalManagerContainer` outside the picker/buttons or pressing `Escape` closes the picker without altering `icon`.
- `pickEmojiOnClick` stops propagation, updates local `icon`, closes the picker, constructs `updatedGoal` via `commitGoalUpdate` preserving `name`, `targetDate`, `targetAmount`, and existing properties, dispatches `updateGoalRedux(updatedGoal)`, and calls `updateGoalApi(props.goal.id, updatedGoal)`.
- All other field handlers (`updateNameOnChange`, `updateTargetAmountOnChange`, `pickDateOnChange`) also use `commitGoalUpdate` so a newly picked icon is never lost when editing another field before modal close.

## 7. Dependency Status

- Used existing `package.json` and `package-lock.json` (`npm ci --no-audit --no-fund`).
- `emoji-mart@3.0.1` and `@types/emoji-mart` were already present in `package.json`.
- Zero new packages were added; React (`17.0.2`), TypeScript (`4.7.3`), and unrelated dependencies were not upgraded.

## 8. Tests Executed and Actual Results

- **Type Check (`npx tsc --noEmit`):** Passed with exit code `0` (0 errors).
- **Jest Unit Tests (`npx react-scripts test --watchAll=false --verbose`):**
  - `src/ui/pages/Main/goals/GoalCard.test.tsx`: **3 passed, 0 failed**
  - `src/ui/components/EmojiPicker.test.tsx`: **1 passed, 0 failed** (with `emoji-mart` mocked to inspect props/callback)
  - `src/ui/features/goalmanager/GoalManager.test.tsx`: **3 passed, 0 failed** (with `emoji-mart` mocked and `updateGoal` spied)
  - **Total:** **3 test suites passed, 7 tests passed, 0 failed**.
- **Unmocked `emoji-mart` SSR Render Check (`node` + `ReactDOMServer.renderToStaticMarkup`):** Confirmed `emoji-mart@3.0.1` `Picker` renders valid markup (`SSR length: 180988`, `has emoji-mart: true`).

## 9. Production Build Result

- **`npm run build` (`react-scripts build`):** Compiled successfully with 0 errors and 0 TypeScript/React warnings.
- Output: `build/static/js/main.c7fae797.js` (`263.7 kB` gzip), `build/static/css/main.82e4c018.css` (`2.03 kB` gzip).

## 10. Manual / Browser Verification Results

Dev server (`npm start` on `http://localhost:3000`) compiled cleanly (`webpack compiled successfully`, `No issues found`). Live browser inspection via the headless webview verified:
- Initial page load (`200 OK`, title `CommBank • Goal Tracker`).
- Remote API cold-start delay followed by `200 OK` on `User`, `Transaction`, `Goal/User`, and `POST /api/Goal` (`https://fencer-commbank.azurewebsites.net`).
- Creating a goal with `+` opened `GoalManager` showing `Add icon` and rendered a new `GoalCard` with the `No goal icon` fallback.
- Theme switcher toggled cleanly between Dark and Light modes, updating the open `GoalManager` modal.
- **Pre-existing unrelated console warning observed:** `TransactionsContent` (`TransactionItem`) logged React's unique `"key"` prop warning (pre-existing code outside our changes).
- **Browser QA blocker on `Add icon` click:** Clicking `Add icon` inside the webview caused `webview_browser` to hit `OP_TIMEOUT` (`1m0s` AUIT webview timeout) as `emoji-mart@3.0.1` exposed ~1,800 interactive nodes (`181 KB` markup) and external sprite requests; therefore, interactive live-browser clicking of an emoji inside the mounted picker and visual post-selection card inspection remain unverified in the live browser and are covered instead by Jest + ReactDOM tests.

## 11. Known Limitations

- **Backend Persistence (`https://fencer-commbank.azurewebsites.net`):** `GoalManager` calls `updateGoal` (`PUT /api/Goal/${goalId}`) with the updated `Goal` including `icon`, matching the Forage specification. Persistence across a full browser reload depends on the external/backend server supporting the `icon` field (covered in the separate backend Forage task); reload persistence was not verified against the remote Azure demo API.
- **Live Browser EmojiPicker Interaction:** Blocked by webview `OP_TIMEOUT` after clicking `Add icon` (`emoji-mart@3.0.1` large DOM + webview timeout).
