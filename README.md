# Hacker News Clone (vite-plus)

A Hacker News alternative built with vite-plus, Vue 3, and TypeScript in a monorepo setup.

## Features

- Vue 3 + TypeScript frontend
- Express server as a proxy to the official Hacker News API
- Monorepo structure with vite-plus
- Browse Top, New, Best, Ask, Show, and Job stories
- View story details and comments
- View user profiles

## Project Structure

```
vite-plus-hacker-news/
├── apps/
│   ├── web/          # Vue 3 frontend
│   └── server/       # Express API proxy server
├── packages/
│   └── utils/        # Shared utilities
├── vite.config.ts    # Root vite config
├── pnpm-workspace.yaml
└── package.json
```

## Prerequisites

- Node.js >= 22.12.0
- pnpm (will be installed automatically)
- vite-plus-cli (`npm install -g vite-plus-cli`)

## Development

1. Install dependencies:

```bash
vite install
```

2. Start the API server (in one terminal):

```bash
pnpm run dev:server
```

3. Start the web app (in another terminal):

```bash
pnpm run dev
```

The web app will be available at http://localhost:5173 and will proxy API requests to the server at http://localhost:3001.

## Scripts

- `pnpm run dev` - Start the web app development server
- `pnpm run dev:server` - Start the API server
- `pnpm run dev:all` - Start all dev servers
- `pnpm run ready` - Format, lint, test, and build everything

## API Endpoints

The server provides the following proxy endpoints to the Hacker News API:

- `GET /api/stories/:type` - Get paginated stories (type: top, new, best, ask, show, job)
- `GET /api/item/:id` - Get an item (story, comment, etc.)
- `GET /api/item/:id/comments` - Get an item with nested comments
- `GET /api/user/:username` - Get a user profile
- `GET /api/topstories` - Get top story IDs
- `GET /api/newstories` - Get new story IDs
- `GET /api/beststories` - Get best story IDs
- `GET /api/askstories` - Get Ask HN story IDs
- `GET /api/showstories` - Get Show HN story IDs
- `GET /api/jobstories` - Get job story IDs
- `GET /api/health` - Health check

## Technologies

- [vite-plus](https://github.com/voidzero-dev/vite-plus) - Unified toolchain for the web
- [Vue 3](https://vuejs.org/) - Progressive JavaScript framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Express](https://expressjs.com/) - Web framework for Node.js
- [Vue Router](https://router.vuejs.org/) - Official router for Vue.js

## Data Source

All data is fetched from the official [Hacker News API](https://github.com/HackerNews/API).

## License

MIT
