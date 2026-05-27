# TradeLogics Website

Marketing website for TradeLogics built with React, TypeScript, and Vite.

## Tech Stack

- React 19
- TypeScript 6
- Vite 8
- ESLint 10
- Vitest + Testing Library

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the printed local URL (typically http://localhost:5173).

## Scripts

- `npm run dev`: Start Vite dev server.
- `npm run build`: Type-check and create a production build.
- `npm run preview`: Preview the production build locally.
- `npm run lint`: Run ESLint across TypeScript/TSX files.
- `npm run test`: Run Vitest in watch mode.
- `npm run test:run`: Run Vitest once (CI-friendly).

## Testing

Unit/component tests use Vitest with jsdom and Testing Library.

- Test setup: `src/test/setup.ts`
- Example suite: `src/App.test.tsx`

Run all tests once:

```bash
npm run test:run
```

## Project Structure

```text
src/
  components/
    Navbar.tsx
    Hero.tsx
    Services.tsx
    AISandbox.tsx
    TechStack.tsx
    ContactForm.tsx
    Footer.tsx
  App.tsx
  main.tsx
```

## Quality Gates

Before shipping changes, run:

```bash
npm run lint
npm run test:run
npm run build
```
