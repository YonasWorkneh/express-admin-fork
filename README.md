# Express Service — Admin Dashboard

Web dashboard for running the courier operation: orders, dispatch and batches,
fleet, staff, branches, customers and loyalty, pricing tariffs, roles, and
reports. Staff sign in here. Customers and drivers use the mobile apps.

Built with React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, Redux
Toolkit (auth and UI state) and Socket.IO (live notifications).

## Getting started

Requirements: Node.js 22+ and npm.

```bash
npm install
cp .env.example .env   # then set VITE_API_BASE_URL
npm run dev            # http://localhost:5173
```

### Environment variables

| Variable            | Required | Description                                              |
| ------------------- | -------- | -------------------------------------------------------- |
| `VITE_API_BASE_URL` | yes      | REST API base URL, no trailing slash                     |
| `VITE_SOCKET_URL`   | no       | Socket.IO server URL. Defaults to `VITE_API_BASE_URL`    |

Values are baked in at build time, so set them in the hosting provider
(Vercel → Project → Settings → Environment Variables) as well.

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the dev server                      |
| `npm run build`     | Typecheck and build to `dist/`            |
| `npm run preview`   | Serve the production build locally        |
| `npm run typecheck` | TypeScript only                           |
| `npm run lint`      | ESLint                                    |
| `npm test`          | Unit tests (Vitest)                       |
| `npm run test:watch`| Unit tests in watch mode                  |

CI (`.github/workflows/ci.yml`) runs typecheck, lint, tests and build on every
pull request.

## Project layout

```
src/
  app/            App wiring: route table (lazy-loaded pages), query client
  pages/          Route-level screens
  features/<x>/   Feature code: components, hooks, lib (pure logic), schemas
  components/     Shared components; components/ui is shadcn/ui
  hooks/          Shared TanStack Query hooks
  lib/
    api/          Axios client (auth + token refresh) and API functions
    socket/       Socket.IO connection, driven by the auth state
    queryKeys.ts  All query keys
  config/         Role → page permissions
  types/          API types
  store/          Redux store (auth, sidebar)
```

### Conventions

- **Routes**: add pages to `src/app/routes.tsx` with the permission that
  guards them. Pages are code-split automatically.
- **Server data**: fetch with TanStack Query hooks, with keys from
  `src/lib/queryKeys.ts`. Older screens still fetch in `useEffect`; move them
  over when you work on them (ESLint's `exhaustive-deps` warnings mark them).
- **Errors**: `toast.error(getApiErrorMessage(error) || "…")` from
  `src/utils/apiErrorMessage.ts`; don't type catch variables as `any`.
- **Session**: only `src/features/auth/session.ts` touches `localStorage`;
  components read auth from the Redux store (`useAuthState`).
- **Colours**: use the theme tokens (`bg-brand`, `hover:bg-brand-hover`,
  `text-brand-accent`) instead of hex values.
- **Pure logic** (payload builders, pricing, formatting) goes in a feature's
  `lib/` folder with a `*.test.ts` next to it.

## Access control

Which pages a role can open is defined in `src/config/rolePermissions.ts`
by role name. This only shapes the UI; the API must enforce permissions on
every endpoint.

## Deployment

Deployed on Vercel as a static SPA. `vercel.json` rewrites all paths to
`index.html`, sets security headers and long-term caching for hashed assets.
The Content-Security-Policy is report-only for now: check the browser console
for violations, then switch the header to `Content-Security-Policy`.
