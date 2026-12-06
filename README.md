# Khan Suraksha AR — Vocational Mining Safety & Compliance Simulator

**AR-Based Vocational Training & Safety Certification Simulator for Jharkhand's Mining, Steel & Mica Processing Workforce**

- **Smart India Hackathon 2026 | Problem Statement ID:** `26041`
- **Target Domain:** Government of Jharkhand — Dept. of Higher & Technical Education / Mines & Geology
- **Statutory Reference Framework:** Mines Act, 1952 • Factories Act, 1948 • DGMS Dhanbad Circulars
- **Mobile App ID:** `gov.jharkhand.miningsafety.ar` (`Khan Suraksha AR`)

> **Academic Prototype Disclaimer:** This platform is an academic simulation prototype built for Smart India Hackathon 2026 (PS ID: 26041) technical demonstration and evaluation. It is not an official Government of Jharkhand or Directorate General of Mines Safety (DGMS) portal.

---

## Executive Summary

Safety training across Jharkhand's industrial and mining corridors (Dhanbad, Bokaro, Ramgarh, Koderma, Giridih, East Singhbhum, Ranchi) faces critical field challenges:
- **High-risk underground and industrial environments** across Coal, Steel, and Mica sites where passive classroom lectures yield low retention.
- **Language and literacy barriers** for tribal frontline workers who need guidance in **Santali (Ol Chiki ᱚᱞ ᱪᱤᱠᱤ)** and **Hindi (हिन्दी)** with spoken audio instructions.
- **Zero-connectivity underground/remote mine zones** requiring offline-first drill execution and opportunistic cloud sync.
- **Statutory auditability** needing tamper-evident safety certifications verifiable by site safety officers, DGMS inspectors, and state nodal officers.

**Khan Suraksha AR** solves these with WebXR / Three.js interactive 3D & camera-first AR safety drills, a consequence-driven assessment engine, HMAC-SHA256 QR certificates, offline IndexedDB queuing, multi-portal compliance analytics, and native Capacitor Android & iOS builds.

---

## System Architecture

```
┌──────────────────────────────────────────────────────────────────────────────┐
│            FRONTLINE WORKER (WebAR PWA / Capacitor Android & iOS)            │
│                                                                              │
│  [ WebXR / Live Camera + Three.js 3D Simulator Engine ]                      │
│       ├── MOD-001: Fire & Explosion Response (PASS Drill)                    │
│       ├── MOD-002: Gas Leak & Confined Space Protocol (CH4/CO/PPE/Buddy)     │
│       ├── MOD-003: Machinery & Moving-Part Safety (LOTO / Pinch Points)      │
│       ├── MOD-004: Electrical & Blasting Clearance (FLP / Blast Cordon)      │
│       └── MOD-005: PPE Compliance & Site Induction (11-Point Gear Check)     │
│                                                                              │
│  [ Consequence & Scoring Engine ] ──> [ SHA-256 HMAC QR Cert Generator ]     │
│  [ Multilingual Voice (EN / हिन्दी / ᱚᱞ ᱪᱤᱠᱤ) ]   [ IndexedDB Offline Store ]│
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        │
                    Opportunistic Sync  │  POST /api/sync
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│               BACKEND API (Node.js + Express + GraphQL + SQLite)             │
│                                                                              │
│   ├── JWT Auth + Token Blacklist + Bcrypt (Cost 12) + Rate Limiting + Helmet │
│   ├── Worker, Cohort & Site Registry (Site-Isolated RBAC)                    │
│   ├── DGMS Statutory Test Authorization & 6-Digit Access Code Gate           │
│   ├── Tamper-Evident Certificate Issuance & Verification (HMAC-SHA256)       │
│   ├── Opportunistic Offline Sync Engine & Sync Audit Log                     │
│   ├── Immutable Compliance Audit Log (audit_events)                          │
│   └── Node.js Built-in SQLite (node:sqlite DatabaseSync)                     │
└───────────────────┬───────────────────────────────────────┬──────────────────┘
                    │                                       │
                    ▼                                       ▼
┌───────────────────────────────────────┐   ┌──────────────────────────────────┐
│   SITE OFFICER & STATE NODAL CONSOLES │   │   DGMS DHANBAD REGULATOR PORTAL  │
│                                       │   │                                  │
│  • Cohort Creation & Worker Enrolment │   │  • Live QR / Hash Tamper Check   │
│  • District/Sector Heatmaps (Chart.js)│   │  • Module Unlock & 6-Digit Codes │
│  • Tribal Language Adoption Analytics │   │  • Statutory Audit Report Export │
│  • 30-Day Refresher Warning Radar     │   │  • Mines Act 1952 Verification   │
└───────────────────────────────────────┘   └──────────────────────────────────┘
```

---

## Core Capabilities

### 1. Five Statutory AR & 3D Training Modules

| Module ID | Title | Phase | Threshold | Est. Duration | Focus Areas |
|---|---|---|---|---|---|
| `MOD-001` | **Fire & Explosion Response** | Phase 1 (Active) | 80% | 12 mins | Emergency exit waypoints, **PASS** extinguisher sequence (Pull, Aim, Squeeze, Sweep), smoke evacuation |
| `MOD-002` | **Gas Leak & Confined Space Protocol** | Phase 1 (Active) | 75% | 15 mins | Multi-gas monitoring (`CH4` > 1.25% threshold, `CO`, `O2`), 3-point PPE donning, buddy-system radio & lifeline signals |
| `MOD-003` | **Machinery & Moving-Part Safety** | Phase 2 (DGMS Gate) | 80% | 10 mins | Conveyor idler in-running nip pinch points, missing mesh guards, emergency trip-wire pull cord, LOTO energy isolation |
| `MOD-004` | **Electrical & Blasting Clearance** | Phase 2 (DGMS Gate) | 85% | 14 mins | Flameproof (FLP) switchgear inspection, trailing cable arc-flash clearance, shot-firing perimeter & blast refuge shelter |
| `MOD-005` | **PPE Compliance & Induction** | Phase 2 (DGMS Gate) | 90% | 8 mins | DGMS 11-point protective gear check, helmet chin strap, cap lamp & battery lock, particulate respirator fit test |

Phase 2 modules (`MOD-003`, `MOD-004`, `MOD-005`) are gated behind **DGMS Statutory Test Authorizations** (`/api/dgms/*`): a DGMS inspector can enable/lock sessions and generate fresh 6-digit statutory access codes for field testing.

### 2. WebXR / 3D Simulator Architecture (`frontend/src/simulator/`)
- **Core (`core/`):** `ARCapabilityDetector` (detects WebXR AR support, camera feed availability, or 3D synthetic tunnel fallback), `ARSessionManager`, `ARHitTestManager`, `ARPlacementManager`, `TrainingScene`.
- **Engine (`engine/`):** `HazardSystem`, `InteractionSystem`, `DecisionSystem`, `ConsequenceEngine` (non-graphic near-miss consequences and corrective coaching), `ScoringSystem`, `AssessmentSystem` (Guided Training vs. Statutory Assessment), `TrainingProgressManager`.
- **3D Models (`models/`):** Procedural Three.js models for `MineTunnelModel`, `FireEmergencyModel`, `GasConfinedModel`, `ConveyorMachineryModel`, `ElectricalBlastingModel`, and `PPEStationModel`.

### 3. Multilingual Support & Spoken Guidance
- **Supported Scripts:** English, **Hindi (`हिन्दी`)**, and **Santali (`ᱚᱞ ᱪᱤᱠᱤ` / Ol Chiki)** using Google Noto Sans Ol Chiki typography.
- **Voice Narration (`AudioSystem.js` / `LanguageContext.jsx`):** Web Speech API voiceover prompts for low-literacy field accessibility.

### 4. Tamper-Evident Cryptographic Certificates
- Issued upon passing a module assessment (`POST /api/certificates/issue`) with a 365-day statutory validity window.
- Signed using **HMAC-SHA256** (`certificateId|workerId|moduleId|siteId|score|issueDate|expiryDate`) and verified via timing-safe comparison (`crypto.timingSafeEqual`).
- Generates printable official certificates and QR codes (`qrcode` + `jspdf`) that can be validated in the DGMS Regulator Portal (`GET /api/certificates/verify/:hashOrId`).

### 5. Offline-First PWA & Native Mobile Apps
- **Offline Storage:** Local IndexedDB store queues completed drills and locally signed certificates while offline and flushes to `POST /api/sync` on reconnection.
- **Capacitor Native Targets:** Configured in `frontend/capacitor.config.json` with `frontend/android/` and `frontend/ios/` projects, plus a standalone APK in `frontend/public/khan-suraksha-android10+.apk` (surfaced only on web browsers via `isNativeApp()` detection).

### 6. Security & Compliance Controls
- **Helmet CSP** (without `unsafe-eval`), HSTS, strict referrer policy, and explicit CORS origin allowlist.
- **Tiered Rate Limiting:** Auth endpoints (`30 / 15m`), sensitive transactions (`120 / 15m`), public QR verification (`200 / 15m`), general API (`600 / 15m`).
- **Authentication & RBAC:** JWT (`HS256`) with 1h admin / 24h worker expiry, logout token blacklisting (`token_blacklist`), `bcrypt` (cost 12) password and worker PIN verification, and site isolation for `SAFETY_OFFICER` accounts.
- **Immutable Audit Trail:** Security and compliance actions logged to `audit_events` (`GET /api/audit/events` restricted to `DGMS_INSPECTOR` and `STATE_NODAL_OFFICER`).

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend & AR** | React 18, Vite 6, Three.js (`0.173`), Chart.js, QRCode, jsPDF, Lucide React, Web Speech API |
| **Mobile Wrapper** | Capacitor 8 (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`), PWA Service Worker |
| **Backend & API** | Node.js (>= 18; built-in `node:sqlite` requires Node 22.5+ / 24.x), Express 4, GraphQL (`graphql-http`), JWT, Bcryptjs, Helmet |
| **Database** | SQLite via `node:sqlite` (`DatabaseSync`) stored in `backend/data/jharkhand_mining_safety.db` (or `/tmp` on Vercel) |
| **Deployment & CI** | Vercel (`vercel.json`), Docker & Docker Compose (`docker-compose.yml`), GitHub Actions (`.github/workflows/ci-cd.yml`) |

---

## Project Structure

```
.
├── .github/workflows/ci-cd.yml     # GitHub Actions build & backend health CI
├── .env.example                    # Environment configuration template
├── docker-compose.yml              # Multi-container backend + Nginx frontend setup
├── package.json                    # Root orchestration scripts (dev, build, seed)
├── vercel.json                     # Vercel multi-service routing (/api, /graphql, frontend)
├── Khan_Suraksha_PRD_and_Pitch_Deck.html / .pdf
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── config.js               # Env vars, JWT/CERT secrets, CORS allowlist
│       ├── server.js               # Express app, Helmet CSP, routes, GraphQL, auto-seed
│       ├── db/
│       │   ├── database.js         # SQLite schema initialization & migrations
│       │   └── seed.js             # Seeded sites, cohorts, workers, modules, certs
│       ├── graphql/
│       │   ├── schema.js           # GraphQL schema (sites, workers, certs, overview)
│       │   └── resolvers.js        # Role-aware & site-isolated resolvers
│       ├── middleware/
│       │   ├── authMiddleware.js   # JWT verification, blacklist, RBAC, site isolation
│       │   └── securityMiddleware.js # Rate limiters, sanitization, error handler
│       ├── routes/
│       │   ├── authRoutes.js       # /api/auth/* (login, worker-login, admin-login, logout)
│       │   ├── workerRoutes.js     # /api/workers/* (list, profile, enroll, cohorts)
│       │   ├── certificateRoutes.js# /api/certificates/* (list, verify, issue, export)
│       │   ├── dgmsRoutes.js       # /api/dgms/* (authorizations, toggle, code gen/verify)
│       │   ├── syncRoutes.js       # /api/sync/* (offline batch sync & audit history)
│       │   └── analyticsRoutes.js  # /api/analytics/* (summary, districts, trend, expiring)
│       └── services/
│           ├── auditService.js     # Immutable compliance audit event logger
│           └── cryptoService.js    # HMAC-SHA256 certificate signing & verification
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── capacitor.config.json
    ├── vite.config.js              # Dev server (:5176) + proxy to :5001
    ├── android/                    # Capacitor Android native project
    ├── ios/                        # Capacitor iOS native project
    ├── public/                     # PWA manifest, service worker, logos, Android APK
    └── src/
        ├── App.jsx                 # Portal routing, domain/role locking, footer & APK link
        ├── context/                # AuthContext, LanguageContext, OfflineSyncContext
        ├── portals/
        │   ├── auth/               # WorkerLoginPage, AdminLoginPage
        │   ├── worker/             # WorkerPortal, FireModuleAR, GasModuleAR, ScenarioQuiz, DigitalCertificate
        │   ├── safety_officer/     # SafetyOfficerDashboard
        │   ├── dgms/               # DGMSPortal
        │   └── state_nodal/        # StateNodalDashboard
        └── simulator/              # WebXR/Three.js core, engine, 3D models, 5 scenarios, UI
```

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js** with built-in `node:sqlite` support (**Node.js 22.5+ or 24.x recommended**; minimum engine listed as `>= 18.0.0` for frontend tooling)
- **npm** `>= 9.0.0`

### 1. Configure Environment (Optional for Local Dev)
```bash
cp .env.example .env
```
Update `JWT_SECRET` and `CERT_SECRET` in `.env` for non-demo environments (e.g. `openssl rand -hex 32`), and set `ENABLE_EVALUATION_CREDENTIALS=true` if you want `/api/auth/credentials-info` enabled.

### 2. Install Dependencies & Seed Database
```bash
npm run install:all
npm run seed
```

### 3. Start Backend & Frontend Concurrently
```bash
npm run dev
```
- **Frontend (Vite):** `http://localhost:5176`
- **Backend Health Check:** `http://localhost:5001/api/health`
- **GraphQL Endpoint:** `http://localhost:5001/graphql`

### Production Frontend Build
```bash
npm run build
```

---

## Running with Docker Compose

```bash
docker-compose up --build
```
- Frontend is served via Nginx on port `5176` (mapped to container port `80`).
- Backend API runs on port `5001` with SQLite data persisted in `./backend/data`.

---

## Capacitor Mobile Builds (Android & iOS)

From `frontend/`:
```bash
# Sync web build to Android project
npm run build:android

# Sync web build to iOS project (macOS + Xcode required)
npm run build:ios
npm run open:ios
```

---

## API Overview

### REST Endpoints (`/api`)
- **Health:** `GET /api/health`
- **Auth:** `POST /api/auth/login`, `POST /api/auth/worker-login`, `POST /api/auth/admin-login`, `POST /api/auth/logout`, `GET /api/auth/credentials-info` *(when `ENABLE_EVALUATION_CREDENTIALS=true`)*
- **Modules & Audit:** `GET /api/modules` *(auth)*, `GET /api/audit/events` *(DGMS / State Nodal)*
- **Workers & Cohorts:** `GET /api/workers`, `GET /api/workers/:id`, `POST /api/workers/enroll`, `GET /api/workers/cohorts/list`, `POST /api/workers/cohorts/create`
- **Certificates:** `GET /api/certificates`, `GET /api/certificates/verify/:hashOrId` *(public)*, `POST /api/certificates/issue`, `GET /api/certificates/export/dgms-report`
- **DGMS Authorizations:** `GET /api/dgms/authorizations`, `POST /api/dgms/toggle-test`, `POST /api/dgms/generate-code`, `POST /api/dgms/verify-code`, `GET /api/dgms/public-status`
- **Offline Sync:** `POST /api/sync`, `GET /api/sync/audit-history`
- **Analytics:** `GET /api/analytics/compliance-summary`, `GET /api/analytics/district-volumes`, `GET /api/analytics/weekly-trend`, `GET /api/analytics/language-distribution`, `GET /api/analytics/expiring-list`

### GraphQL (`/graphql`)
Supports `complianceOverview`, `complianceSummary`, `sites`, `workers`, `worker(id)`, and `verifyCertificate(hashOrId)`.

---

## Seeded Demo Accounts (Evaluation Only)

When seeded via `npm run seed`:

### Frontline Worker Login (`#worker-login`)
| Worker Code | Name | Site | Language | PIN |
|---|---|---|---|---|
| `JH-WRK-001` | Birsa Hansda | BCCL Jharia Colliery #4 (Dhanbad) | Santali | `1234` |
| `JH-WRK-002` | Shibu Soren | BCCL Jharia Colliery #4 (Dhanbad) | Santali | `1234` |
| `JH-WRK-003` | Sunil Murmu | BCCL Jharia Colliery #4 (Dhanbad) | Santali | `1234` |
| `JH-WRK-004` | Champa Marandi | Koderma Mica Mining Zone (Koderma) | Santali | `1234` |
| `JH-WRK-005` | Raju Mahato | SAIL Bokaro Steel Plant (Bokaro) | Hindi | `1234` |

### Admin & Regulator Login (`#admin-login`, default password: `password123`)
| Role | Username | Name | Portal Route |
|---|---|---|---|
| Site Safety Officer | `officer1` | Rajesh Mahato | `#admin/officer` |
| Site Safety Officer (Bokaro) | `officer2` | Anand Murmu | `#admin/officer` |
| DGMS Statutory Inspector | `dgms_inspector` | Dr. A.K. Sengupta | `#admin/dgms` |
| State Nodal Officer | `state_nodal` | Priya Soren | `#admin/state` |

### Default DGMS Module Access Codes
- `MOD-001` (Enabled): `184920`
- `MOD-002` (Enabled): `294715`
- `MOD-003` (Locked by default): `849201`
- `MOD-004` (Locked by default): `632194`
- `MOD-005` (Locked by default): `518742`

---

## Additional Project Documentation

- [Khan_Suraksha_PRD_and_Pitch_Deck.pdf](Khan_Suraksha_PRD_and_Pitch_Deck.pdf) — Full 19-page Product Requirements Document and Pitch Deck blueprint
- [Khan_Suraksha_PRD_and_Pitch_Deck.html](Khan_Suraksha_PRD_and_Pitch_Deck.html) — Interactive HTML PRD & Pitch Deck

---

## License

Licensed under the [MIT License](LICENSE).
