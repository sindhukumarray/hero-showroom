# Hero Showroom — Premium Automotive Showroom & Motorcycle Discovery Platform

## 1. Overview
Hero Showroom is a commercial-grade automotive showroom and motorcycle discovery web application built on the MERN stack (MongoDB, Express, React, Node.js). The platform connects motorcycle enthusiasts and prospective buyers with authorized dealerships, comprehensive technical specifications, variant pricing, digital test-ride scheduling, side-by-side comparison tools, finance EMI estimators, and administrative management workflows.

---

## 2. Implemented Platform Features

The platform spans full customer discovery, transactional engagement, customer dashboards, and administrative controls:

### 🔐 Authentication & Role-Based Access Control (RBAC)
- **JWT Session Security:** Secure stateless token authentication with HTTP Authorization header (`Bearer <token>`).
- **Password Security:** Salted hashing with `bcryptjs` (work factor 10).
- **User Roles:** Distinct `customer` and `admin` permission tiers.
- **Frontend Session Management:** React Context (`AuthContext`) with automatic token restoration, interceptor-based 401 handling, and session teardown.
- **Route Guards:** Role-aware `ProtectedRoute` components guarding customer dashboards and administrative portals.
- **Accessible Login Experience:** Client-side validation, password visibility toggle, accessible error alerts (`role="alert"`), and redirect retention.

### 🏍️ Motorcycle Catalogue & Detailed Specifications
- **Multi-Faceted Filtering:** Real-time filtering by brand, body style / category, displacement (CC), and pricing boundaries.
- **Specification Matrix:** Exhaustive technical sheets covering engine architecture, displacement, power, torque, transmission, mileage, fuel capacity, braking systems (ABS/disc), and suspension setups.
- **Variant Pricing:** Multi-variant definitions with ex-showroom pricing, color schemes, and availability indicators.
- **Curated Asset Imagery:** High-resolution vehicle gallery and responsive image handling with multi-tiered SVG and canvas fallback systems.

### 🏢 Showroom Directory & Geolocation Discovery
- **Dealership Locator:** Showrooms catalogued by city, operating hours, physical address, direct contact phone, and geolocation coordinates.
- **Brand Affiliations:** Filter dealership discovery by brand representation.
- **Showroom Detail Views:** Comprehensive dealership profile showing inventory, location, and test ride scheduling entry points.

### ⚖️ Side-by-Side Motorcycle Comparison Matrix
- **Comparative Specifications:** Compare up to 3 motorcycles simultaneously across engine, dimensions, braking, fuel efficiency, and price.
- **Advantage Highlights:** Visual indicators denoting segment-leading specifications.
- **Storage Persistence:** Selection state synchronizes across browser sessions via `localStorage` with duplicate and capacity guards.
- **Direct Integration:** Quick launch into EMI calculation and dealership inquiry directly from the comparison matrix.

### 💳 Financial EMI Calculator
- **Interactive Loan Modeler:** Real-time sliders and numeric inputs for vehicle price, down payment, loan tenure (months), and annual interest rate.
- **Reducing Balance Formula:** Accurate financial formulation supporting 0% promotional finance schemes and 100% full down-payment options.
- **Breakdown Visualization:** Principal amount, total interest payable, total payment obligation, and monthly installment breakdown.
- **Financial Compliance:** Clear indicative disclaimers clarifying estimates without collecting sensitive banking credentials.

### 📅 Lead Capture & Test Ride Booking
- **Dealership Inquiries:** Customer lead capture with showroom assignment, intended vehicle of interest, and purchase timeline.
- **Test Ride Scheduling:** Preferred date, time slot, and dealership selection.
- **Status Lifecycle:** Inquiries and test rides transition through structured states (`pending`, `confirmed`, `completed`, `cancelled`).

### 🏷️ Promotional Offers & Deals
- **Seasonal Campaigns:** Promotional discounts, festive exchange bonuses, and financing deals.
- **Deal Boundaries:** Valid date ranges, eligible models, and transparent terms & conditions.

### ⭐ Customer Reviews & Ratings
- **Verified Customer Ratings:** 1-to-5 star ratings with title, detailed review feedback, and ownership timeline.
- **Aggregated Metrics:** Weighted average score calculations and sentiment distributions.
- **Administrative Moderation:** Reviews subject to audit and status moderation.

### 🔔 Customer Dashboard, Favorites & Notifications
- **Customer Portal:** Dedicated user dashboard (`/dashboard`) managing active inquiries, booked test rides, and profile settings.
- **Favorites Wishlist:** Instant toggle and persistence of saved motorcycles across sessions.
- **Notification Inbox:** Notification center informing users of inquiry updates, test ride confirmations, and new offers.

### 🛠️ Administrative Console
- **Centralized Admin Portal (`/admin`):** Comprehensive metrics dashboard for platform operations.
- **Catalogue Management:** Full CRUD operations for brands, cities, motorcycles, variants, and showrooms.
- **Lead & Test Ride Management:** Dealership lead review, contact verification, and status updates.
- **Review Moderation:** Review approval and moderation controls.

---

## 3. Monorepo Architecture & Directory Structure

The project is structured as a unified npm monorepo with clean separation between the React client and the Express backend:

```text
hero-showroom/
├── client/                             # Frontend Web Application (React 18 + Vite)
│   ├── public/                         # Public static assets & media
│   ├── src/
│   │   ├── animations/                 # Framer Motion animation variants & motion sanitizers
│   │   ├── assets/                     # Images, brand marks, and static vectors
│   │   ├── components/                 # Reusable UI component library
│   │   │   ├── auth/                   # ProtectedRoute, Auth forms
│   │   │   ├── compare/                # CompareBar, CompareButton, CompareBikeItem, CompareEmptyState
│   │   │   ├── dashboard/              # Activity lists, dashboard metric cards, profile section
│   │   │   ├── favorites/              # FavoriteButton
│   │   │   ├── finance/                # Interactive EMI Calculator
│   │   │   ├── leads/                  # Dealership lead inquiry forms
│   │   │   ├── notifications/          # Notification bell, drawer, item cards
│   │   │   ├── reviews/                # RatingStars, ReviewCard, ReviewForm, ReviewList
│   │   │   ├── testRides/              # Test ride scheduling forms
│   │   │   ├── Button.jsx              # Reusable Button primitive
│   │   │   ├── Card.jsx                # Reusable Card primitive
│   │   │   ├── Badge.jsx               # Reusable Badge primitive
│   │   │   ├── Input.jsx               # Reusable Input primitive
│   │   │   ├── Modal.jsx               # Accessible dialog modal
│   │   │   ├── Loading.jsx             # Accessible spinner and skeleton loaders
│   │   │   ├── ErrorState.jsx          # Error presentation with retry CTA
│   │   │   ├── EmptyState.jsx          # Empty state fallback
│   │   │   └── BikeCard.jsx            # Standalone motorcycle display card
│   │   ├── context/                    # React Context providers (AuthContext, NotificationContext, CompareContext)
│   │   ├── hooks/                      # Custom hooks (useAuth, useSEO, usePrefersReducedMotion)
│   │   ├── layouts/                    # Application shells (RootLayout, AdminLayout, Header, Footer)
│   │   ├── pages/                      # Page route views (Home, Bikes, Showrooms, Admin, etc.)
│   │   │   └── admin/                  # Administrative management consoles (Bikes, Showrooms, Leads, etc.)
│   │   ├── routes/                     # Central application router (AppRoutes)
│   │   ├── services/                   # Axios API service clients (auth, bike, showroom, admin, etc.)
│   │   ├── test/                       # Vitest setup & DOM polyfills (setup.js)
│   │   ├── utils/                      # Client utilities (formatters, bikeImages, emiCalculator)
│   │   ├── App.jsx                     # Top-level application component with providers
│   │   ├── index.css                   # Global styles & Tailwind CSS configuration
│   │   └── main.jsx                    # Vite React application entrypoint
│   ├── .eslintrc.json                  # ESLint configuration with React & Vitest rules
│   ├── .eslintignore                  # ESLint ignore rules
│   ├── .env.example                    # Frontend environment template
│   ├── package.json                    # Client dependencies and scripts
│   ├── vercel.json                     # Vercel SPA routing rewrite rules
│   └── vite.config.js                  # Vite configuration & Vitest testing setup
│
├── server/                             # Backend API Service (Node.js + Express)
│   ├── src/
│   │   ├── config/                     # Environment configuration & MongoDB connection
│   │   ├── constants/                  # Domain constants (roles, statuses, entity types)
│   │   ├── controllers/                # Request handlers (auth, bike, showroom, admin, lead, etc.)
│   │   ├── middleware/                 # Error handler, 404 handler, CORS, JWT auth, rate limiter
│   │   ├── models/                     # Mongoose schemas (User, Bike, Showroom, Lead, Review, etc.)
│   │   ├── routes/                     # Express REST routers (/api/auth, /api/bikes, /api/admin, etc.)
│   │   ├── seeds/                      # Database seed scripts for platform bootstrapping
│   │   ├── services/                   # Business logic layers (adminService, bikeService, etc.)
│   │   ├── utils/                      # API response formatters, logger, redaction, token utilities
│   │   ├── validators/                 # Request payload validation schemas
│   │   ├── app.js                      # Express application composition & middleware pipeline
│   │   └── server.js                   # Server entrypoint and graceful shutdown lifecycle
│   ├── .eslintrc.json                  # ESLint configuration for Node.js CommonJS
│   ├── .eslintignore                  # ESLint ignore rules
│   ├── .env.example                    # Backend environment template
│   └── package.json                    # Server dependencies and scripts
│
├── .gitignore                          # Monorepo git ignore rules
├── package.json                        # Root workspace configuration & orchestration scripts
└── README.md                           # Platform documentation
```

### Architectural Principles
- **Backend Flow:** `Client Request → Rate Limiter / CORS → Express Router → Auth Guard → Controller → Service / Mongoose Model → MongoDB → Unified JSON Response`
- **Frontend Architecture:** Component-driven React 18, Tailwind CSS utility styling, centralized Axios API layer with JWT interceptors, responsive viewport handling, and WAI-ARIA accessible patterns.

---

## 4. Environment Variables

Real environment configurations (`.env`) are strictly excluded from version control via `.gitignore`. Templates are maintained in their respective sub-packages:

### Client Configuration (`client/.env.example`)
| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base URL of the backend REST API | `http://localhost:5000/api` |

### Server Configuration (`server/.env.example`)
| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | Local server port | `5000` |
| `NODE_ENV` | Application runtime mode (`development`, `test`, `production`) | `development` |
| `MONGODB_URI` | MongoDB connection string (Atlas remote URI or local) | `mongodb://localhost:27017/hero_showroom` |
| `CLIENT_URL` | Allowed client origin for CORS header reflection | `http://localhost:5173` |
| `JWT_SECRET` | Secret key used to sign and verify JSON Web Tokens (min 32 chars in production) | `<your-secure-jwt-secret>` |
| `JWT_EXPIRES_IN` | Lifespan of generated JWT access tokens | `7d` |

---

## 5. Getting Started & Local Development

### Prerequisites
- **Node.js:** v18.0.0 or later (v20+ recommended, tested on v24)
- **npm:** v9.0.0 or later
- **MongoDB:** Local MongoDB instance or MongoDB Atlas cluster URI

### 1. Installation
Install all dependencies across root, server, and client from the monorepo root:
```bash
npm run install:all
```
*(Or install individually via `cd server && npm install` and `cd client && npm install`)*

### 2. Configure Environment Files
Create `.env` files from the provided templates:
```bash
# Server environment
cp server/.env.example server/.env

# Client environment
cp client/.env.example client/.env
```
Update `server/.env` with your valid `MONGODB_URI` and a secure `JWT_SECRET`.

### 3. Database Seeding (Optional)
Populate your database with sample brands, cities, motorcycles, and showrooms:
```bash
npm run seed --prefix server
```

### 4. Running the Applications
Run backend and frontend concurrently or in dedicated terminals:

**Terminal 1 — Backend API:**
```bash
npm run dev:server
```
Backend API will start at `http://localhost:5000` (API routes mounted at `/api`).

**Terminal 2 — Frontend Application:**
```bash
npm run dev:client
```
Frontend development server will open at `http://localhost:5173`.

---

## 6. Monorepo Scripts Reference

All primary workflows are available directly from the repository root:

### Monorepo Root Scripts
| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `npm run dev --prefix client` | Starts Vite frontend dev server |
| `npm run dev:client` | `npm run dev --prefix client` | Starts Vite frontend dev server |
| `npm run dev:server` | `npm run dev --prefix server` | Starts Express backend server with nodemon |
| `npm run build` | `npm run build:client && npm run build:server` | Compiles client production bundle & validates server entrypoint |
| `npm run build:client` | `npm run build --prefix client` | Builds client production bundle to `client/dist` |
| `npm run build:server` | `npm run build --prefix server` | Verifies backend syntax and entrypoint execution |
| `npm run lint` | `npm run lint:client && npm run lint:server` | Executes ESLint across both frontend and backend |
| `npm run lint:client` | `npm run lint --prefix client` | Runs ESLint on React JSX, hooks, and frontend utilities |
| `npm run lint:server` | `npm run lint --prefix server` | Runs ESLint on Node.js controllers, services, and middleware |
| `npm test` | `npm run test:client && npm run test:server` | Executes unified test suite (Vitest + static audits + backend suites) |
| `npm run test:client` | `npm test --prefix client` | Runs client Vitest unit tests (10 files) and 12 static audit suites |
| `npm run test:server` | `npm test --prefix server` | Runs 29 backend regression test suites |
| `npm run install:all` | `npm install --prefix server && npm install --prefix client` | Installs dependencies across both packages |

### Client Scripts (`client/package.json`)
| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Starts local Vite dev server with Hot Module Replacement (HMR) |
| `npm run build` | `vite build` | Compiles production assets into `dist/` |
| `npm run preview` | `vite preview` | Previews production build locally |
| `npm run lint` | `eslint src --ext .js,.jsx` | Runs ESLint code quality checks across frontend source |
| `npm run test:unit` | `vitest run` | Runs all 10 Vitest runtime component and integration test files |
| `npm run test:watch` | `vitest` | Runs Vitest in interactive watch mode |
| `npm run test:static` | `node test-step3.js && ...` | Runs 12 frontend static, accessibility, and contract audit suites |
| `npm test` | `npm run test:unit && npm run test:static` | Unified client test runner executing both unit and static checks |

### Server Scripts (`server/package.json`)
| Script | Command | Description |
| :--- | :--- | :--- |
| `npm start` | `node src/server.js` | Launches production server process |
| `npm run dev` | `nodemon src/server.js` | Launches development server with file watch auto-reload |
| `npm run build` | `node --check src/server.js` | Syntax verification for server entrypoint |
| `npm run lint` | `eslint src/` | Runs ESLint checks on backend source files |
| `npm test` | `node test-step2.js && ...` | Executes full 29-suite backend regression test without mutating production DB |
| `npm run test:seed` | `node test-step6b-demo-seed.js` | Validates in-memory mock database seeding logic |
| `npm run test:live` | `node test-step3-live-db.js` | Executes live database connectivity and query audit against MongoDB Atlas |
| `npm run seed` | `node src/seeds/seed.js` | Bootstraps connected MongoDB with initial catalog and dealer data |

---

## 7. Testing & Quality Assurance Architecture

The repository enforces a structured three-tier automated testing pyramid:

### Tier 1 — Frontend Runtime Component & Integration Tests (Vitest + React Testing Library)
Run via `npm run test:unit --prefix client`:
- **`Button.test.jsx` (7 tests):** Variants, sizes, icon positioning, loading states, accessibility (`aria-busy`, `aria-disabled`), and event handlers.
- **`BikeCard.test.jsx` (6 tests):** Vehicle attributes, technical specifications, price range formatting, details navigation, and image error fallback.
- **`RatingStars.test.jsx` (4 tests):** Readonly accessibility semantics (`role="img"`), interactive radiogroup semantics (`role="radiogroup"`), click handlers, and hover tooltip feedback.
- **`EmiCalculator.test.jsx` (11 tests):** Default loan calculations, quick tenure buttons, quick down payment percentage buttons, reset behavior, legal disclaimer, manual price inputs, manual slider adjustments, zero-interest loans, 100% down payment (no loan), and invalid/boundary value handling.
- **`LoginPage.test.jsx` (7 tests):** Required field validation, email regex validation, password length checks, password visibility toggle (`Eye`/`EyeOff`), successful login with redirect retention, and API error presentation.
- **`RegisterPage.test.jsx` (7 tests):** Full registration form fields, required validations, name/password length bounds, email format checks, success acknowledgement screen, and API failure alert rendering.
- **`CompareBikeItem.test.jsx` (4 tests):** Chip attributes, removal callback with exact bike ID, image error fallback, and null safety.
- **`ProtectedRoute.test.jsx` (5 tests):** Session loading spinner, unauthenticated visitor redirect to `/login`, unauthorized role redirect to `/`, and authorized child content rendering.
- **`CompareContext.test.jsx` (8 tests):** Empty comparison state, adding models, removing models, duplicate prevention, max-3 constraint enforcement, `localStorage` synchronization, initial mount restoration, `ComparePage` empty state rendering, and floating `CompareBar` drawer visibility.
- **`BikesPage.test.jsx` (8 tests):** Production catalogue integration, loading skeleton, card grid rendering with specs, empty state on zero matches, API error handling with retry CTA, search submission, category chip filters, pagination ("Page 1 of 2"), and card compare toggle interactions.

### Tier 2 — Frontend Static & Contract Verification (12 Suites)
Run via `npm run test:static --prefix client`:
- **Step 3 & Step 4 Base Checks:** Build artifact existence, reduced-motion compliance, route configuration, and core UI component structure.
- **Auth Frontend Audit (`test-step3f-auth-frontend.mjs`):** Token storage key, request interceptors, 401 response handling, and form UX.
- **Customer Dashboard Audit (`test-step3g-dashboard.mjs`, `test-step3p-dashboard.mjs`):** Tab navigation, activity lists, and WAI-ARIA compliance.
- **Leads & Test Rides Audit (`test-step3i-leads-test-rides.mjs`):** Form validation, field requirements, and status display.
- **Promotional Offers Audit (`test-step3j-offers.mjs`):** Offer card layouts, model bindings, and validity windows.
- **Favorites & Wishlist Audit (`test-step3k-favorites.mjs`):** Heart button states, optimistic UI, and user isolation.
- **Reviews & Ratings Audit (`test-step3l-reviews.mjs`):** Star ratings, submission validations, and review display.
- **Notification Drawer Audit (`test-step3m-notifications.mjs`):** Notification badge, drawer overlay, and read state toggles.
- **Compare Matrix Audit (`test-step3n-compare.mjs`):** Specification comparisons and advantage highlights.
- **EMI Financial Estimator Audit (`test-step3o-emi.mjs`):** Loan calculation math accuracy, edge-case validation, and disclaimer compliance.

### Tier 3 — Backend Regression Test Suites (29 Safe Suites)
Run via `npm run test:server`:
- **Phase 2 Foundational & Catalogue APIs:** Database config errors, health endpoint, 404 handler, centralized error middleware, Mongoose models, Brand API, City API, Showroom API, and Motorcycle API.
- **Phase 3 Auth & User Operations:** User model validation, bcrypt password hashing, JWT generation, login/register endpoints, auth middleware guards, session restoration (`/api/auth/me`), leads, test rides, offers, favorites, reviews, and notifications.
- **Phase 4 Admin Portal Endpoints:** Admin route protection, brand & city management, showroom CRUD, motorcycle & variant CRUD, lead state management, review moderation, and admin dashboard analytics.
- **Phase 5 Reliability, Security & Production Hardening:** Security headers, rate limiting, payload size limits (1MB), CORS whitelisting, production environment validation, query sanitization, and structured JSON logging.

---

## 8. Deployment Architecture

### Frontend (Client)
- **Target:** Vercel, Netlify, or any static hosting platform.
- **Single Page Application Routing:** Handled via `client/vercel.json` with a catch-all rewrite to `/index.html`.
- **Build Command:** `npm run build:client` (Output directory: `client/dist`).

### Backend (Server)
- **Target:** Render, Railway, AWS ECS, or any Node.js container environment.
- **Start Command:** `npm start` (working directory `server/`).
- **Production Hardening:** Centralized error handling, CORS reflection based on `CLIENT_URL`, request rate limiting, payload protection, and structured logging.
