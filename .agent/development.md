# Development

## Run

```bash
npm i
npm run dev
```

`bbuutoonnss` comes from `package.json` like any other dependency.

## Local bbuutoonnss

To work on the library and the editor together, put in `.env.development.local`:

```sh
BBUUTOONNSS_SRC=../bbuutoonnss
```

The dev server then uses the library source from that folder. Details in [bbuutoonnss.md](./bbuutoonnss.md).

## Scripts

| Command | Purpose |
|---------|---------|
| `npm start` / `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |
| `npm test` | Vitest |

## Backend

Not in this repo.

Socket endpoints used by frontend:

- Rooms list: `http://localhost:3000`, path `/rooms`
- Pattern room: `API_URL`, path `/room`, query `{ name }`

After socket.io-client upgrade to v4, backend must run **socket.io server v3+** (prefer v4).

## Port

Default Vite port 5173. Override with `npm run dev -- --port <n>`.
