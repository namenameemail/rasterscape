# Agent docs — rasterscape

Internal notes for Cursor agents working on this repo. Start here before making changes.

## Files

| File | Contents |
|------|----------|
| [project.md](./project.md) | What the app is, stack, layout |
| [development.md](./development.md) | Run, build, local deps |
| [dependencies.md](./dependencies.md) | External libs, versions, audit history |
| [bbuutoonnss.md](./bbuutoonnss.md) | UI lib: install, local source, release |

## Quick start

```bash
npm i
npm run dev
```

See [development.md](./development.md).

## Conventions

- `bbuutoonnss` is a normal dependency. Local source is opt-in via `BBUUTOONNSS_SRC` in `.env.development.local`.
- Backend API is **not** in this repo; socket.io rooms need a separate server (v4+ after security upgrade).
- Update these docs when you learn something non-obvious about the project.
