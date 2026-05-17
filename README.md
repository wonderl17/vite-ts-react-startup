# Vite React Startup Template

A lightweight React + TypeScript starter created with the latest official Vite template.

## Use This Template

Click **Use this template** on GitHub, or create a new project from the command line:

```bash
npx degit wonderl17/vite-ts-react-startup my-app
cd my-app
npm install
npm run dev
```

## Stack

- Vite 8
- React 19
- TypeScript 6
- ESLint 10

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` when you need local configuration. Vite only exposes variables prefixed with `VITE_` to browser code.

## Project Shape

```text
src/
  App.tsx      # Starter screen and page structure
  App.css      # Component-level styles
  index.css    # Global tokens and reset
  main.tsx     # React entry point
```

This template intentionally stays small. Add routing, data fetching, state management, or a component library only when the product needs them.

## License

MIT
