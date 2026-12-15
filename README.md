# CommBank Goal Tracker

Frontend web application for the Forage CommBank Engineering simulation, built with React 17, TypeScript, Redux Toolkit, and styled-components.

## Features Implemented

- **Goal Icon Support (`src/api/types.ts`):** Added optional `icon?: string | null` to the `Goal` interface to store native Unicode emoji while preserving compatibility with goals that have no icon.
- **Goal Card Icon Display (`src/ui/pages/Main/goals/GoalCard.tsx`):** Displays the goal's selected emoji prominently (`5.5rem`) when a valid icon is present, with a neutral fallback icon when missing/null/empty.
- **Reusable Emoji Picker (`src/ui/components/EmojiPicker.tsx`):** Wraps `emoji-mart@3.0.1` (`BaseEmoji`, `Picker`) with `emoji-mart/css/emoji-mart.css`, reads the active theme from Redux (`selectMode`), sets `showPreview={false}`, `showSkinTones={false}`, `color="primary"`, and forwards `onClick`.
- **Goal Manager Icon Workflow (`src/ui/features/goalmanager/GoalManager.tsx`):** Integrates `AddIconButton`, `GoalIcon`, and `EmojiPicker` so users can add or change goal emojis, close the picker without selecting (Escape key, clicking outside inside the modal, or toggling), update local & Redux state immediately while preserving all other goal fields, and prevent accidental form submission (`type="button"` on `TransparentButton`).

## Prerequisites & Setup

- Node.js and npm

Install locked dependencies:

```shell
npm ci
```

## Available Scripts

- **Start development server:** `npm start` (http://localhost:3000)
- **Type check:** `npx tsc --noEmit`
- **Run unit tests:** `CI=true npm test -- --watchAll=false`
- **Production build:** `npm run build`

## Backend Persistence Note

The frontend sends updates via `updateGoal` (`PUT ${API_ROOT}/api/Goal/${goalId}` in `src/api/lib.ts`, pointing to `https://fencer-commbank.azurewebsites.net`). Whether selected icons persist across full page reloads depends on the backend `Goal` model and `PUT` endpoint storing and returning the `icon` property (handled in the separate Forage backend task).
