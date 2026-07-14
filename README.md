# Enterprise Dashboard with Real-time Analytics

A production-ready enterprise dashboard featuring real-time analytics, advanced state management, comprehensive testing, and performance optimization. Built with React 18, TypeScript, Redux Toolkit, and modern frontend architecture patterns.

## Project Overview

This project demonstrates a scalable, maintainable React application architecture suitable for enterprise use, covering:

- Advanced state management with Redux Toolkit + Redux Persist
- Real-time data via WebSocket
- Route protection with authentication guards
- Feature-based folder organization
- Atomic design component system
- Full testing stack (Jest, React Testing Library, Cypress, Storybook)

## Key Features

### 🚀 Performance Optimizations
- Code splitting with `React.lazy()` and `Suspense`
- Component memoization with `React.memo`
- Expensive calculation caching with `useMemo` / `useCallback`
- Debounced search input
- Bundle size optimization with manual chunking (vendor / redux)

### 🔧 Advanced State Management
- Redux Toolkit with feature-based slices (`auth`, `dashboard`, `notifications`)
- Custom middleware for logging and API dispatch tracking
- State persistence with Redux Persist (auth whitelisted)
- Optimistic updates for chart data edits, with automatic rollback on failure

### 📊 Real-time Analytics
- WebSocket service with automatic reconnect (exponential backoff, 5 attempts)
- Live dashboard updates streamed into Redux state
- Interactive line chart with Recharts

### 🧪 Testing
- Unit tests with Jest + React Testing Library (`src/**/__tests__`)
- E2E tests with Cypress (`cypress/e2e`)
- Component documentation via Storybook (`.storybook`, `*.stories.tsx`)

### 🏗️ Architecture
- Feature-based organization (`src/features/*`)
- Atomic design component system (`src/components/{atoms,molecules,organisms,templates}`)
- Custom hooks for reusable logic (`useAuth`, `useWebSocket`, `useLocalStorage`, `useDebounce`)
- TypeScript strict mode with path aliases (`@/`, `@components/`, `@features/`, etc.)

## Technical Stack

| Category | Technology |
|---|---|
| Framework | React 18 (Concurrent Features) |
| Language | TypeScript (strict mode) |
| Build Tool | Vite |
| State Management | Redux Toolkit + Redux Persist |
| Routing | React Router v6 (nested routes, guards) |
| UI Components | Material UI |
| Data Visualization | Recharts |
| Server State | TanStack React Query, Axios |
| Testing | Jest, React Testing Library, Cypress |
| Docs | Storybook |

## Folder Structure

```
week10-enterprise-dashboard/
├── src/
│   ├── app/
│   │   ├── store/            # Redux store, root reducer, middleware
│   │   ├── hooks/             # Typed useAppDispatch / useAppSelector
│   │   └── providers/
│   ├── features/
│   │   ├── auth/               # slice, service, hook, types
│   │   ├── dashboard/          # slice, service, hook, types
│   │   └── notifications/      # slice
│   ├── components/
│   │   ├── atoms/               # Button, Input, Icon
│   │   ├── molecules/           # SearchBar, UserMenu
│   │   ├── organisms/           # Header, Sidebar, DataTable
│   │   └── templates/           # DashboardLayout, AuthLayout
│   ├── hooks/                    # useWebSocket, useLocalStorage, useDebounce
│   ├── services/
│   │   ├── api/                   # Axios instance + interceptors
│   │   └── websocket/              # WebSocketService
│   ├── utils/                       # formatters, validators, constants
│   ├── types/                        # global.d.ts, api.types.ts
│   ├── routes/                        # AppRouter, RequireAuth guard
│   ├── pages/                          # Dashboard, Analytics, Settings, Login
│   └── main.tsx
├── cypress/e2e/
├── .storybook/
├── .github/workflows/ci.yml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Development Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev

# Type-check
npm run type-check

# Lint
npm run lint

# Run unit tests
npm test

# Run E2E tests (requires dev server running)
npm run test:e2e

# Run Storybook
npm run storybook

# Production build
npm run build
npm run preview
```

## Architecture Notes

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
WebSocketService (reconnect + backoff)
      ↓
useWebSocket hook
      ↓
dispatch(setRealTimeData)
      ↓
dashboardSlice.chartData (Redux state)
      ↓
Recharts LineChart (re-renders on update)
```

### Route Protection

`RequireAuth` wraps the `DashboardLayout` route; unauthenticated users are redirected to `/auth/login` with the original location preserved in router state for post-login redirect.

## Testing Strategy

| Layer | Tool | Location |
|---|---|---|
| Unit | Jest + RTL | `src/**/__tests__` |
| Component docs | Storybook | `*.stories.tsx` |
| E2E | Cypress | `cypress/e2e` |

## CI/CD

`.github/workflows/ci.yml` runs type-checking, linting, unit tests, and a production build on every push/PR, and deploys to Vercel on pushes to `main`.

## Next Steps / Extension Ideas

- Wire up a real backend (or MSW mocks) for `authAPI` and `dashboardAPI`
- Add role-based route guards (admin-only routes)
- Add virtualization (e.g. `react-window`) to `DataTable` for large datasets
- Add CSV/PDF/PNG export to the dashboard charts
- Add i18n (e.g. `react-i18next`) and PWA support (`vite-plugin-pwa`)
