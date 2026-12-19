# CommBank Goal Tracker

React + TypeScript + Redux Toolkit frontend for the CommBank Goal Tracker application, updated to support goal emoji icons on cards and inside the Goal Manager modal.

## Features Implemented (Task 2 — Frontend)

- **Goal Model (`src/api/types.ts`):** Added `icon: string | null` to the `Goal` interface while keeping all existing properties and compatibility with goals without icons.
- **Goal Card Icon Display (`src/ui/pages/Main/goals/GoalCard.tsx`):** Renders `goal.icon` using a styled `5.5rem` heading (`Icon`) on each card.
- **Emoji Picker Wrapper (`src/ui/components/EmojiPicker.tsx`):** Wraps `emoji-mart@3.0.1` (`Picker` & `BaseEmoji`) synced with Redux `themeSlice` (`selectMode`) for automatic `light` / `dark` theming, with previews and skin tones disabled.
- **Goal Manager Icon Controls (`src/ui/features/goalmanager/GoalManager.tsx`):**
  - Shows **Add icon** (`AddIconButton`) when a goal has no icon.
  - Shows the selected emoji (`GoalIcon` inside `TransparentButton`) when an icon exists, allowing users to click and change it.
  - Opens/closes `EmojiPicker` using `useState` and handles `pickEmojiOnClick` (stopping propagation, updating local state, closing picker, and dispatching `updateGoal` to Redux while preserving existing goal fields).

## Running Locally

```bash
npm install
npm run start
```

Open `http://localhost:3000` in your browser.

## Testing & Production Build

```bash
npm test -- --watchAll=false
npm run build
```
