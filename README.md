# Kanban Task Dashboard

Kanban ToDo dashboard built with Next.js, React Query, Zustand, and dnd-kit.
The project demonstrates frontend architecture, server-state management, and drag-and-drop interactions using a mock API.

---

## Tech Stack

* Next.js 15 (App Router)
* TanStack React Query
* Zustand
* dnd-kit
* shadcn/ui + Tailwind CSS
* json-server (mock API)

---

## Features

* Create, update, and delete tasks
* Drag and drop between columns
* Infinite scroll per column
* Search by title or description (debounced)
* Optimistic UI updates
* Toast feedback

---

## Local Setup

Install dependencies:

```bash
npm install
```

Start the mock API:

```bash
npm run api
```

Start the development server:

```bash
npm run dev
```

App runs at:

```
http://localhost:3000
```

API runs at:

```
http://localhost:4000/tasks
```

---

## Deployment

Live demo:

```
https://mind-luster-xi.vercel.app/
```

The project is deployed on Vercel.

---

## Important Note (Mock API Limitation)

This project uses a mock database (`db.json`).

In the deployed version, create, update, and delete operations do not persist after refresh due to Vercel's serverless filesystem limitations.

Locally, all CRUD operations work correctly using json-server.

---

## Project Structure

```
src/
  app/
  features/tasks/
  shared/
  providers/
```

Feature-based architecture is used to keep logic modular and maintainable.

---

## Scripts

```
npm run dev     # start Next.js
npm run api     # start mock API
npm run build   # production build
npm run start   # run production build
```
