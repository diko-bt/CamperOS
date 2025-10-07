# Smart Dashboard - CamperOS

## Overview

CamperOS is a modular, intelligent dashboard system designed for campers and smart vehicles. It provides a comprehensive interface for managing entertainment, navigation, productivity, home automation, and personal wellness through 14 specialized widgets. The system is built for offline-first operation with local data storage, optimized for low-power hardware, and designed for touch-based interaction across multiple device form factors (tablets, laptops, in-dash screens).

The application features a sophisticated layout system with three distinct modes (Rail, Bottom Bar, and Horizontal Slider), multi-user profile support with role-based permissions, and a comprehensive theming system including light, dark, and automotive night modes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: TailwindCSS with custom design system based on Material Design 3 principles
- **State Management**: React Context API for global state (Theme, Widget, User contexts)
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

**Design System**:
- Three theme modes: Light, Dark, and Ocean (automotive night mode)
- Touch-optimized with minimum 48px touch targets
- Adaptive layout system supporting rail navigation, bottom bar, and horizontal slider modes
- Typography: Inter for UI, JetBrains Mono for data displays
- Color system with semantic meanings for energy states, alerts, and status indicators

**Widget System**:
- 14 modular widgets: Weather, Calendar, Energy, Smart Home, Multimedia, Maps, Cinema, Communication, Health, Finance, Camera, News, AI Studio, and Creative
- Each widget is a self-contained React component
- Widgets support three states: active, paused, disabled
- Permission-based access control: full, view-only, hidden

**Layout Modes**:
- **Rail Mode**: Desktop sidebar navigation with grid layout for widgets
- **Bottom Bar**: Mobile-optimized bottom navigation
- **Slider Mode**: Full-screen horizontal carousel with focus on single widgets

### Backend Architecture

**Server Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ESM module support
- **Development**: tsx for TypeScript execution during development
- **Production Build**: esbuild for server bundling, Vite for client bundling

**Data Storage**:
- File-based JSON storage in `/data` directory for user profiles
- In-memory Map data structures with persistence layer
- Storage interface (`IStorage`) for future database migration support

**API Design**:
- RESTful endpoints for profile management
- Routes:
  - `GET /api/profiles` - List all user profiles
  - `GET /api/profiles/:id` - Get specific profile
  - `POST /api/profiles` - Create new profile
  - `PATCH /api/profiles/:id` - Update profile
  - `DELETE /api/profiles/:id` - Delete profile

**Data Schema** (`shared/schema.ts`):
- Shared types between frontend and backend
- Zod schemas for runtime validation
- User roles: admin, guest, family
- Widget configurations with position and permission settings

### Authentication & Authorization

**User Management**:
- Multi-profile system without traditional authentication
- Profile selection on application start
- Role-based access control (RBAC):
  - **Admin**: Full access to all widgets and settings
  - **Guest**: Read-only access to selected widgets
  - **Family**: Shared access with collaborative features
- Profile data stored in localStorage for session persistence
- Widget permissions controlled per-user profile

### External Dependencies

**UI Components & Styling**:
- @radix-ui/* family - Headless UI primitives (14+ packages)
- TailwindCSS - Utility-first CSS framework
- class-variance-authority - Type-safe variant styling
- Recharts - Data visualization for energy, weather, and health widgets

**Data Visualization**:
- recharts for charts and graphs in Energy, Weather, and Health widgets
- Supports area charts, line charts with customizable themes

**Development Tools**:
- Vite with custom plugins (@replit/vite-plugin-*) for development experience
- TypeScript for type safety
- Drizzle ORM configured for future PostgreSQL integration (@neondatabase/serverless)

**Form & Validation**:
- react-hook-form for form state management
- zod for schema validation
- @hookform/resolvers for integrating Zod with React Hook Form

**Planned Integrations** (based on project vision):
- OpenWeatherMap API for weather data
- Ollama/Flowise for local AI capabilities
- Qdrant for vector memory (optional)
- Multi-room audio and media server integration
- IoT device orchestration for smart home features
- Wearable integration for health tracking

**Database Migration Path**:
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined in `shared/schema.ts`
- Connection ready for Neon serverless PostgreSQL
- Current implementation uses file-based storage as interim solution

### State Management Strategy

**Context Providers** (nested hierarchy):
1. **UserContext**: Current user, profile management, permissions
2. **ThemeContext**: Theme selection and application
3. **WidgetContext**: Active widgets, layout mode, widget state management

**Data Flow**:
- Server state managed by TanStack Query with custom fetch wrapper
- Local state via React useState/useReducer within components
- Global UI state via Context API
- Widget configurations synced between contexts and backend storage

### Development & Deployment

**Scripts**:
- `dev`: Development server with tsx
- `build`: Production build (Vite + esbuild)
- `start`: Production server
- `db:push`: Drizzle schema migrations

**Build Output**:
- Client assets: `dist/public`
- Server bundle: `dist/index.js`
- Vite handles client-side code splitting and optimization