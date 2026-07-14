# Enterprise Dashboard with Real-time Analytics

A production-ready enterprise dashboard featuring real-time analytics, advanced state management, comprehensive testing, and performance optimization. Built with React 18, TypeScript, Redux Toolkit, and modern frontend architecture patterns.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.x-764ABC?logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technical Stack](#technical-stack)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
  - [Feature-Based Organization](#feature-based-organization)
  - [Atomic Design Component System](#atomic-design-component-system)
  - [State Management Flow](#state-management-flow)
  - [Real-time Data Flow](#real-time-data-flow)
  - [Route Protection](#route-protection)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Available Scripts](#available-scripts)
- [Testing](#testing)
- [Performance](#performance)
- [CI/CD](#cicd)
- [Component Hierarchy](#component-hierarchy)
- [How Requirements Were Met](#how-requirements-were-met)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This project demonstrates a scalable, maintainable React application architecture suitable for enterprise use. It was built to showcase production-grade frontend patterns end-to-end — not just a UI, but the surrounding infrastructure: state management, real-time data, testing, CI/CD, and documentation.

**Goals:**
- **Scalability** — a feature-based folder structure and atomic design component system that stays organized as the codebase grows
- **Maintainability** — strict TypeScript, centralized state management, and a consistent service layer for all network access
- **Real-time responsiveness** — a resilient WebSocket layer that streams live data into the UI with automatic reconnection
- **Production readiness** — automated testing (unit, integration, E2E), linting/formatting, and a CI/CD pipeline that gates deployment on passing checks
- **User experience** — optimistic UI updates, code-splitting for fast initial loads, and route guards that protect authenticated views

---

## Key Features

### 🚀 Performance Optimizations
- Code splitting with `React.lazy()` and `Suspense` at the route level
- Component memoization with `React.memo`
- Expensive calculation caching with `useMemo` / `useCallback`
- Debounced search input (`useDebounce`)
- Manual bundle chunking (vendor / redux) via Vite's Rollup config
- Bundle size optimization with tree shaking

### 🔧 Advanced State Management
- Redux Toolkit with feature-based slices (`auth`, `dashboard`, `notifications`)
- Custom middleware for API dispatch logging and error handling
- State persistence with Redux Persist (auth session survives reloads)
- Optimistic updates for chart data edits, with automatic rollback on failure
- Typed `useAppDispatch` / `useAppSelector` hooks — no untyped `useSelector` calls anywhere in the app

### 📊 Real-time Analytics
- WebSocket integration for live data via a dedicated `WebSocketService`
- Automatic reconnection with exponential backoff (5 attempts)
- Real-time notification system
- Interactive charts with Recharts
- Live dashboard stat cards and streaming line chart

### 🧪 Comprehensive Testing
- Unit tests with Jest and React Testing Library
- Integration-style tests for hooks and reducers
- E2E tests with Cypress covering the login → dashboard flow
- Component documentation and visual testing with Storybook

### 🏗️ Modern Architecture
- Feature-based folder structure
- Atomic design component system (atoms → molecules → organisms → templates → pages)
- Custom hooks for reusable logic (`useAuth`, `useDashboard`, `useWebSocket`, `useLocalStorage`, `useDebounce`)
- TypeScript with strict mode enabled
- Absolute imports with path aliases (`@/`, `@app/`, `@features/`, `@components/`, `@hooks/`, `@services/`, `@utils/`)

---

## Technical Stack

| Category | Technology | Purpose |
|---|---|---|
| Framework | React 18 | Concurrent rendering, Suspense-based code splitting |
| Language | TypeScript (strict mode) | Compile-time type safety across app, state, and API layers |
| Build Tool | Vite | Fast dev server, optimized production bundling, path aliases |
| State Management | Redux Toolkit + Redux Persist | Predictable global state with persisted auth session |
| Routing | React Router v6 | Nested routes, layouts, and authentication guards |
| UI Components | Material UI | Accessible, consistent design system primitives |
| Data Visualization | Recharts | Interactive, responsive charting |
| Server State / HTTP | TanStack React Query, Axios | Data fetching, caching, and a typed HTTP client |
| Real-time | Native WebSocket API | Live analytics updates with reconnect/backoff logic |
| Testing | Jest, React Testing Library, Cypress | Unit, integration, and E2E coverage |
| Documentation | Storybook | Isolated component development and visual documentation |

---

## Screenshots

> Rendered from the app's actual implemented component styles.

**Login**

Authentication screen guarding the dashboard route tree via `RequireAuth`.

**Dashboard**

Live stat cards and a real-time revenue trend chart streamed over WebSocket.

*(See `/docs/screenshots` or the project documentation PDF for full-size images.)*

---

## Project Structure

```
week10-enterprise-dashboard/
├── src/
│   ├── app/
│   │   ├── store/
│   │   │   ├── index.ts               # Root reducer, persisted store config
│   │   │   └── middleware/
│   │   │       ├── apiMiddleware.ts
│   │   │       └── loggerMiddleware.ts
│   │   ├── hooks/
│   │   │   ├── useAppDispatch.ts
│   │   │   ├── useAppSelector.ts
│   │   │   └── index.ts
│   │   └── providers/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/useAuth.ts
│   │   │   ├── services/authAPI.ts
│   │   │   ├── slices/authSlice.ts
│   │   │   └── types/auth.types.ts
│   │   ├── dashboard/
│   │   │   ├── hooks/useDashboard.ts
│   │   │   ├── services/dashboardAPI.ts
│   │   │   ├── slices/dashboardSlice.ts
│   │   │   └── types/dashboard.types.ts
│   │   └── notifications/
│   │       └── slices/notificationSlice.ts
│   ├── components/
│   │   ├── atoms/          # Button, Input, Icon
│   │   ├── molecules/      # SearchBar, UserMenu
│   │   ├── organisms/      # Header, Sidebar, DataTable
│   │   └── templates/      # DashboardLayout, AuthLayout
│   ├── hooks/
│   │   ├── useWebSocket.ts
│   │   ├── useLocalStorage.ts
│   │   └── useDebounce.ts
│   ├── services/
│   │   ├── api/axiosConfig.ts
│   │   └── websocket/WebSocketService.ts
│   ├── utils/
│   │   ├── formatters/
│   │   ├── validators/
│   │   └── constants/
│   ├── types/
│   │   ├── global.d.ts
│   │   └── api.types.ts
│   ├── routes/
│   │   ├── AppRouter.tsx
│   │   └── RequireAuth.tsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Analytics/
│   │   ├── Settings/
│   │   └── Login/
│   └── main.tsx
├── cypress/e2e/
├── .storybook/
├── .github/workflows/ci.yml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Architecture

### Feature-Based Organization

Each feature owns its Redux slice, service (API calls), types, and hooks. This keeps domain logic co-located and prevents cross-feature coupling — `features/dashboard` never reaches into `features/auth` internals directly, only through the typed store.

### Atomic Design Component System

| Layer | Examples | Responsibility |
|---|---|---|
| Atoms | `Button`, `Input`, `Icon` | Style-only primitives, no business logic |
| Molecules | `SearchBar`, `UserMenu` | Compose atoms with light interaction logic |
| Organisms | `Header`, `Sidebar`, `DataTable` | Functional UI blocks composed of molecules |
| Templates | `DashboardLayout`, `AuthLayout` | Page shells that arrange organisms via `<Outlet />` |
| Pages | `Dashboard`, `Analytics`, `Settings`, `Login` | Route-level screens, lazy-loaded |

### State Management Flow

```
UI Components
      ↓
Custom Hooks (useAuth, useDashboard)
      ↓
Redux Toolkit Slices (createAsyncThunk)
      ↓
Service Layer (authAPI, dashboardAPI via Axios)
      ↓
Backend API
```

### Real-time Data Flow

```
WebSocketService (reconnect + backoff, 5 attempts)
      ↓
useWebSocket hook
      ↓
dispatch(setRealTimeData)
      ↓
dashboardSlice.chartData (Redux state)
      ↓
Recharts LineChart (re-renders on update)
```

`WebSocketService` opens a persistent connection and retries with exponential backoff on disconnect. Incoming messages are parsed and dispatched into the `dashboard` slice, which the Recharts line chart re-renders against automatically via `useAppSelector`.

**Optimistic updates:** editing a chart data point dispatches `updateChartData`, which immediately applies the change locally (`optimisticUpdate`) before the network request resolves. If the request fails, `revertUpdate` rolls the state back — keeping the UI responsive without risking silent data drift.

### Route Protection

`RequireAuth` wraps the authenticated route tree. Unauthenticated users are redirected to `/auth/login` with the originally requested location preserved in router state, enabling a return-to-origin redirect after login.

```tsx
<Route
  path="/"
  element={
    <RequireAuth>
      <DashboardLayout />
    </RequireAuth>
  }
>
  <Route index element={<Dashboard />} />
  <Route path="analytics" element={<Analytics />} />
  <Route path="settings" element={<Settings />} />
</Route>
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20 recommended, matches CI)
- npm 9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-org>/enterprise-dashboard-realtime-analytics.git
cd enterprise-dashboard-realtime-analytics

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env

# 4. Start the development server
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Environment Variables

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL for the REST API | `https://api.example.com` |
| `VITE_WS_URL` | WebSocket endpoint for real-time updates | `wss://api.example.com/ws` |
| `VITE_ENV` | Current environment name | `development` |

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite dev server with hot module replacement |
| `npm run build` | Type-checks and produces an optimized production build |
| `npm run preview` | Serves the production build locally |
| `npm test` | Runs the Jest unit/integration test suite |
| `npm run test:e2e` | Opens Cypress for end-to-end testing |
| `npm run storybook` | Launches Storybook on port 6006 |
| `npm run type-check` | Runs the TypeScript compiler in no-emit mode |
| `npm run lint` | Runs ESLint with automatic fixes |

---

## Testing

| Layer | Target Coverage | Tooling |
|---|---|---|
| Components | 90% | Jest + React Testing Library |
| Hooks | 95% | Jest + React Testing Library |
| Reducers / slices | 100% | Jest |
| Utilities | 100% | Jest |
| Integration (user flows) | 85% | React Testing Library |
| E2E | Critical paths only | Cypress |

```bash
npm test              # unit + integration tests
npm run test:e2e      # Cypress E2E (requires dev server running)
npm run storybook     # component docs / visual testing
```

Run coverage locally with:

```bash
npm test -- --coverage
```

---

## Performance

| Metric | Target |
|---|---|
| Initial load (gzipped) | < 100 KB |
| Async route chunks | 5+ lazy-loaded chunks |
| Tree shaking | 95%+ dead-code elimination |
| Lighthouse Performance | 95+ |
| Lighthouse Accessibility / Best Practices / SEO | 100 |
| WebSocket reconnection | < 2 seconds |
| Chart update rate | 60 FPS |
| Large dataset render | < 100 ms |

---

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and pull request:

1. Install dependencies (`npm ci`)
2. Type-check (`npm run type-check`)
3. Lint (`npm run lint`)
4. Unit tests (`npm test`)
5. Production build (`npm run build`)

On pushes to `main`, the pipeline deploys automatically to Vercel.

---

## Component Hierarchy

```
App.tsx (Suspense root)
└── AppRouter
    ├── AuthLayout
    │   └── Login (page)
    │       ├── Input (atom)
    │       └── Button (atom)
    └── RequireAuth (route guard)
        └── DashboardLayout
            ├── Header (organism)
            │   ├── SearchBar (molecule)
            │   └── UserMenu (molecule) → Button (atom)
            ├── Sidebar (organism)
            └── Outlet: Dashboard / Analytics / Settings (pages)
                ├── DataTable (organism)
                └── Recharts LineChart
```

---

## How Requirements Were Met

| Requirement | Implementation |
|---|---|
| React 18 with TypeScript strict mode | `"strict": true` in `tsconfig.json`; all components, hooks, and slices are fully typed with no implicit `any` |
| Redux Toolkit for global state management | Feature-based slices (`authSlice`, `dashboardSlice`, `notificationSlice`) combined in `app/store/index.ts`, with typed `useAppDispatch`/`useAppSelector` hooks |
| React Router v6, nested routing & route guards | `AppRouter.tsx` defines nested routes under `DashboardLayout` and `AuthLayout`; `RequireAuth` guards the authenticated tree |
| State persistence | Redux Persist whitelists the `auth` slice to `localStorage` so sessions survive page reloads |
| Optimistic updates | `updateChartData` thunk in `dashboardSlice` applies changes immediately and reverts on failure |
| Real-time analytics (WebSocket) | `WebSocketService` + `useWebSocket` hook stream live data into Redux state with auto-reconnect |
| Interactive charts | Recharts `LineChart` renders `dashboard.chartData` reactively |
| Component library | Material UI as the base component/theme layer |
| Custom hooks for reusable logic | `useAuth`, `useDashboard`, `useWebSocket`, `useLocalStorage`, `useDebounce` |
| Code splitting & performance | Route-level `React.lazy()` + `Suspense`; manual Vite chunk splitting |
| Testing (unit, integration, E2E) | Jest + RTL unit tests, Cypress E2E spec covering login → dashboard |
| Component documentation | Storybook config with working stories, extensible to all atoms/molecules |
| CI/CD pipeline | `.github/workflows/ci.yml` runs type-check, lint, tests, build, then deploys on `main` |

---

## Roadmap

- [ ] Wire up a real backend (or MSW mocks) for `authAPI` and `dashboardAPI`
- [ ] Add role-based route guards for admin-only routes
- [ ] Add virtualization (`react-window`) to `DataTable` for large datasets
- [ ] Add CSV/PDF/PNG export to dashboard charts
- [ ] Add internationalization (`react-i18next`)
- [ ] Add PWA support (`vite-plugin-pwa`)
- [ ] Run a real Lighthouse CI pass and record measured coverage numbers once deployed

---

## Contributing

1. Fork the repository and create a feature branch: `git checkout -b feature/my-feature`
2. Make your changes, following the existing feature-based/atomic-design structure
3. Run `npm run lint` and `npm run type-check` before committing
4. Add or update tests for any behavior change
5. Open a pull request describing the change and why it's needed

---

## License

MIT — see [LICENSE](./LICENSE) for details.
