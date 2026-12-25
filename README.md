# Obsidian Plugin Empty

Minimal Obsidian plugin development environment based on `typsidian`.

## Requirements

- Node.js 20+
- Obsidian desktop app

## Setup

```bash
npm install
npm run setup:vault
npm run dev
```

Open `debug-vault/` in Obsidian, then enable the `Obsidian Plugin Empty` community plugin.

## Scripts

- `npm run dev`: watch build from `src/main.ts` to `main.js`
- `npm run build`: typecheck and one-shot build
- `npm run typecheck`: TypeScript check only
- `npm run setup:vault`: create `debug-vault` and symlink plugin
- `npm run dev:vault`: setup vault and start watch build
