# GymFlow

A clean, minimal workout routine manager built with Next.js, Tailwind CSS, and SQLite.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![SQLite](https://img.shields.io/badge/SQLite-native-green?style=flat-square)

---

## Requirements

- **Node.js 22+** (uses the built-in `node:sqlite` module)
- npm

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The `gym.db` database file is created automatically on first run — no setup needed.

### Production build

```bash
npm run build
npm start
```

---

## Features

- **Create, edit, and delete** workout routines
- **Filter by muscle group** from the sidebar
- **Search** by title or description
- **10 muscle groups** — Chest, Back, Shoulders, Biceps, Triceps, Legs, Glutes, Core, Full Body, Cardio
- **Dark premium UI** inspired by Notion and Linear
- **Responsive grid** — adapts from 1 to 4 columns
- Client-side and server-side **validation**
- **Loading states** and empty state screens

---

## Project Structure

```
gym-routines/
├── app/
│   ├── api/routines/
│   │   ├── route.ts          # GET (list) · POST (create)
│   │   └── [id]/route.ts     # GET · PUT · DELETE by ID
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Main page with all UI logic
│
├── components/
│   ├── Sidebar.tsx           # Muscle group filters
│   ├── RoutineCard.tsx       # Routine card with color badges
│   ├── RoutineForm.tsx       # Create / edit form
│   ├── Modal.tsx             # Reusable modal dialog
│   ├── DeleteConfirm.tsx     # Delete confirmation
│   └── icons.tsx             # Inline SVG icons
│
└── lib/
    ├── db.ts                 # SQLite singleton + schema init
    ├── types.ts              # Shared TypeScript types
    └── validations.ts        # Payload validation helpers
```

---

## API Endpoints

| Method   | Endpoint                          | Description              |
|----------|-----------------------------------|--------------------------|
| `GET`    | `/api/routines`                   | List all routines        |
| `GET`    | `/api/routines?search=push`       | Search by title/description |
| `GET`    | `/api/routines?muscle_group=Chest`| Filter by muscle group   |
| `POST`   | `/api/routines`                   | Create a routine         |
| `GET`    | `/api/routines/:id`               | Get a routine by ID      |
| `PUT`    | `/api/routines/:id`               | Update a routine         |
| `DELETE` | `/api/routines/:id`               | Delete a routine         |

**POST body example:**
```json
{
  "title": "Push Day — Chest & Triceps",
  "description": "Bench press 4x8, Dips 3x12, Overhead press 3x10",
  "muscle_group": "Chest"
}
```

---

## Tech Stack

| Tech         | Purpose                        |
|--------------|--------------------------------|
| Next.js 14   | Framework (App Router)         |
| TypeScript   | Static typing                  |
| Tailwind CSS | Utility-first styling          |
| node:sqlite  | Built-in SQLite (Node 22+)     |
| Syne         | Display font                   |
| DM Sans      | Body font                      |