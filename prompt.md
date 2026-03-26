# Vibe To-Do App

## Description

A simple to-do list app where users can add and list tasks. Built with Next.js (App Router), SQLite via better-sqlite3, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Database:** SQLite via better-sqlite3 (stored at `data/tasks.db`)
- **Styling:** Tailwind CSS v4
- **Dev Server:** Turbopack

## Architecture

- `src/lib/db.ts` — SQLite connection and schema initialization
- `src/app/api/tasks/route.ts` — API route handlers (GET + POST)
- `src/app/page.tsx` — Client-side UI (form + task list)

## API

| Method | Endpoint     | Description              |
|--------|------------- |--------------------------|
| GET    | /api/tasks   | List all tasks (newest first) |
| POST   | /api/tasks   | Add a new task (`{ title }`)  |

## Database Schema

```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

## Requirements

- Users can add a task by typing a title and clicking "Add"
- All tasks are displayed in a list, ordered newest first
- Tasks persist across page reloads and server restarts (SQLite on disk)
- Empty titles are rejected (client-side guard + API 400 response)
- No authentication — single-user, local app

## Running

```bash
npm install
npm run dev
```

Open http://localhost:3000.
