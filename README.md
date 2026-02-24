# Kanban Task Dashboard

Production-grade Kanban ToDo Dashboard built with Next.js 15, React Query, Zustand, dnd-kit, and shadcn/ui.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Server State**: TanStack React Query
- **Client State**: Zustand
- **HTTP**: Axios
- **Drag & Drop**: dnd-kit
- **UI**: shadcn/ui + Tailwind CSS
- **Mock API**: json-server

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Start the mock API (in a separate terminal)

```bash
npm run api
```

This starts json-server on `http://localhost:4000` with `db.json`.  
API endpoint: [http://localhost:4000/tasks](http://localhost:4000/tasks)

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Alternative: Global json-server

```bash
npm install -g json-server
json-server --watch db.json --port 4000
```

## Features

- **CRUD**: Create, update, delete tasks
- **Drag & Drop**: Move tasks between columns (backlog, in_progress, review, done)
- **Pagination**: Load more per column via infinite scroll
- **Search**: Debounced search by title or description
- **Optimistic Updates**: Instant UI feedback on mutations
- **Toast Notifications**: Success and error feedback

## Project Structure

```
src/
├── app/                 # Next.js App Router
├── providers/           # React Query provider
├── features/tasks/     # Task feature module
│   ├── api/            # API layer
│   ├── hooks/          # React Query hooks
│   ├── store/          # Zustand store (UI state)
│   ├── components/     # Task UI components
│   ├── constants/
│   └── utils/
└── shared/             # Shared utilities and components
    ├── lib/            # Axios, QueryClient, utils
    ├── hooks/          # useDebounce, useToast
    └── components/     # Loader, EmptyState, shadcn UI
```

## Scripts

- `npm run dev` - Start Next.js dev server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run api` - Start json-server on port 4000
- `npm run lint` - Run ESLint

## Deployment

Deploy to [Vercel](https://vercel.com) (recommended for Next.js):

1. Push the repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add environment variable `NEXT_PUBLIC_API_URL` = `http://localhost:4000` for local API, or your production API URL
4. Deploy

**Note:** The mock API (json-server) runs locally. For production, replace the Axios baseURL in `src/shared/lib/axios.js` with your deployed API URL, or use a serverless function.
