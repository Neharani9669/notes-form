# Notes App (Codetikki Assessment)

## Project Overview
A React-based Notes Management app where users can add, view, and delete notes. It demonstrates solid component architecture, state management, and thoughtful UI/UX.

## How to Run
1. Node.js version >= 18
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. Open in browser: `http://localhost:5173`

## Component Breakdown
- `App.jsx` – Main container holding state.
- `NoteForm.jsx` – Handles adding new notes with validation.
- `NoteList.jsx` – Renders the list of notes.
- `NoteItem.jsx` – Displays single note with delete button.
- `Loader.jsx` – Shows loading state.
- `EmptyState.jsx` – Displays message when no notes exist.

## State Explanation
- State lives in `App.jsx`.
- `notes` array holds all notes.
- `loading` controls loader simulation.
- Functions `addNote` and `deleteNote` passed to components via props.

## Assumptions/Limitations
- No backend; all notes exist in React state.
- No external state management libraries.
- Minimal CSS framework-free styling for clarity.
- Loader is simulated with a timeout of 1.5s.
