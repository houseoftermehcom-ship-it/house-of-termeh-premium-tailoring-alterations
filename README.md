# Cloudflare Workers Chat Demo

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/houseoftermehcom-ship-it/house-of-termeh-premium-tailoring-alterations)

A production-ready full-stack chat application built on Cloudflare Workers. Features a reactive frontend with React, shadcn/ui, and TanStack Query, powered by a type-safe Hono backend using Durable Objects for persistent user, chat, and message storage.

## Features

- **Real-time Chat Boards**: Create chats, send messages with user attribution.
- **Durable Objects**: Per-entity storage (Users, Chats) with automatic indexing and pagination.
- **Type-Safe APIs**: Shared types between frontend and worker.
- **Modern UI**: shadcn/ui components, Tailwind CSS, dark mode, responsive design.
- **State Management**: TanStack Query for data fetching/mutations.
- **Serverless Architecture**: Zero-config scaling on Cloudflare's edge.
- **Mock Data Seeding**: Pre-populated users/chats for instant demos.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, shadcn/ui, Tailwind CSS, TanStack Query, React Router
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject pattern)
- **Storage**: SQLite-backed Durable Objects
- **Utils**: Zod, Immer, Framer Motion, Lucide Icons
- **Build Tools**: Bun, Wrangler, Cloudflare Vite Plugin

## Quick Start

1. **Install dependencies**:
   ```bash
   bun install
   ```

2. **Run locally**:
   ```bash
   bun dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

3. **Type generation** (for Worker env types):
   ```bash
   bun cf-typegen
   ```

## Local Development

- **Frontend**: Hot-reload with `bun dev`.
- **Backend**: Routes auto-reload via dynamic import in `worker/index.ts`.
- **API Endpoints**:
  | Method | Endpoint | Description |
  |--------|----------|-------------|
  | GET | `/api/users` | List users (paginated) |
  | POST | `/api/users` | Create user |
  | GET | `/api/chats` | List chats |
  | POST | `/api/chats` | Create chat |
  | GET | `/api/chats/:chatId/messages` | List messages |
  | POST | `/api/chats/:chatId/messages` | Send message |
  | DELETE | `/api/users/:id` | Delete user |
  | POST | `/api/users/deleteMany` | Bulk delete users |

- **Custom Routes**: Add to `worker/user-routes.ts` and restart dev server.

## Deployment

Deploy to Cloudflare Workers with assets (SPA):

```bash
bun run deploy
```

Or manually:

```bash
bun build  # Builds frontend to dist/
wrangler deploy
```

Configure your `wrangler.jsonc` with account ID and custom domain if needed.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/houseoftermehcom-ship-it/house-of-termeh-premium-tailoring-alterations)

## Project Structure

```
├── src/              # React frontend
├── worker/           # Hono + Durable Objects backend
├── shared/           # Shared types
├── package.json      # Bun scripts
└── wrangler.jsonc    # Worker config
```

## Extending the App

- **New Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **New Routes**: Add to `worker/user-routes.ts`.
- **UI Components**: Use shadcn/ui via `npx shadcn-ui@latest add <component>`.
- **Pages**: Add routes in `src/main.tsx`.

## Scripts

| Script | Description |
|--------|-------------|
| `bun dev` | Local dev server |
| `bun build` | Build frontend |
| `bun lint` | ESLint |
| `bun deploy` | Build + deploy |
| `bun preview` | Preview production build |

## License

MIT. See [LICENSE](LICENSE) for details.