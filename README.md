# PANELVERSE — Preeti Chikkali Portfolio

> **PANELVERSE** is an editorial developer portfolio for **Preeti Chikkali**, combining comic book storytelling, anime-inspired cinematic aesthetics, and modern full-stack software craftsmanship. Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and a secure **Node.js Express REST API**.

---

## 📁 Repository Structure

```text
PREETI-PORTFOLIO/
├── frontend/                        # Next.js 14 App Router, TypeScript, Tailwind CSS
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin/               # Protected Admin Dashboard & Management Studios
│   │   │   ├── error.tsx            # Global Error Boundary & Crash Recovery
│   │   │   ├── not-found.tsx        # Comic 404 Lost Dimension Screen
│   │   │   ├── robots.ts            # Dynamic Search Engine Robots Rules
│   │   │   ├── sitemap.ts           # Dynamic XML Sitemap Indexer
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx           # Root Layout with JSON-LD & Accessibility Skip Links
│   │   │   └── page.tsx             # Public Single-Page Editorial Portfolio
│   │   ├── components/
│   │   │   ├── admin/               # Admin Auth, Modals, Sidebar, Toasts
│   │   │   ├── layout/              # Navbar, Footer
│   │   │   ├── shared/              # JSON-LD Schema Generator
│   │   │   └── ui/                  # ComicPanel, SpeechBubble, CustomCursor, Buttons
│   │   ├── sections/                # Hero, About, Skills, Projects, Experience, Research, Contact
│   │   ├── lib/
│   │   │   ├── api.ts               # Public Client API
│   │   │   ├── adminApi.ts          # Authenticated Admin Axios Client & Interceptors
│   │   │   └── data.ts              # Canonical Developer Resume Data
│   │   └── types/                   # Shared TypeScript Interfaces
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                         # Node.js, Express, Mongoose, Zod, JWT
│   ├── src/
│   │   ├── config/                  # MongoDB Connection & Built-in Email Templates
│   │   ├── controllers/             # Portfolio, Admin, Contact, Authentication
│   │   ├── middleware/              # JWT Auth, Upload (Multer), Error Handlers
│   │   ├── models/                  # ContactMessage, EmailTemplate, Admin, Projects, Skills, etc.
│   │   ├── routes/                  # Contact, Admin, Portfolio, Health
│   │   ├── services/                # Resend & Nodemailer Email Service with Fallback
│   │   ├── utils/                   # Zod Validation Schemas & Sanitizers
│   │   ├── scripts/                 # Automated Test Suites & Seeding Scripts
│   │   └── app.js                   # Express Application Setup (Helmet, CORS, Rate Limiters)
│   ├── server.js                    # Server Bootstrapper with Graceful Cloud Shutdown
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom editorial design tokens
- **Motion**: Framer Motion & GSAP animations
- **Icons**: Lucide React, React Icons
- **HTTP Client**: Axios with request/response interceptors

### Backend
- **Runtime**: Node.js v20+ / v22+
- **Framework**: Express.js
- **Database**: MongoDB Atlas via Mongoose ODM
- **Authentication**: JWT, bcryptjs, HTTP-only cookies
- **Security**: Helmet, CORS origin whitelisting, Express Rate Limit, Zod validation
- **Email Service**: **Resend** (primary) with Nodemailer SMTP fallback and dev simulation
- **File Uploads**: Multer with 5MB quota and MIME type validation

---

## 🚀 Local Installation & Execution

### Prerequisites
- Node.js (v18.17+ or v20+)
- npm (v9+)
- MongoDB connection string (or run in in-memory dev mode)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Configure `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/panelverse?retryWrites=true&w=majority
JWT_SECRET=super_secret_jwt_random_key_here
FRONTEND_URL=http://localhost:3000

# Administrator Credentials
ADMIN_EMAIL=chikkalipreeti08@gmail.com
ADMIN_PASSWORD=your_secure_admin_password

# Resend Email Configuration (Optional in local dev)
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=onboarding@resend.dev
EMAIL_FROM_NAME="Preeti Chikkali (PANELVERSE)"
OWNER_NOTIFICATION_EMAIL=chikkalipreeti08@gmail.com
```

Seed Database and Create Admin Account:
```bash
npm run seed
npm run create-admin
npm run dev
```
Backend runs at `http://localhost:5000` (Health check: `http://localhost:5000/api/health`).

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
```

Configure `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start Development Server:
```bash
npm run dev
```
Portfolio runs at `http://localhost:3000`.
Admin Portal accessible at `http://localhost:3000/admin`.

---

## 🧪 Testing & Verification

Run all test suites across frontend and backend:

### Backend Tests
```bash
cd backend

# Run Phase 6 Email & Contact Automation Test Suite (23/23 Tests)
node src/scripts/testEmailPhase6.js

# Run Public API & Admin Authentication Suite (17/17 Tests)
node src/scripts/testEndpoints.js
```

### Frontend Tests & Builds
```bash
cd frontend

# Run ESLint Check
npm run lint

# Run Next.js Production Build & Static Page Generation
npm run build
```

---

## 🌐 Production Deployment Guides

### Frontend Deployment (Vercel)
1. Push your repository to GitHub.
2. In Vercel, import the repository and select the **`frontend`** directory as the Root Directory.
3. Framework Preset: **Next.js**.
4. Configure Environment Variables in Vercel Project Settings:
   - `NEXT_PUBLIC_API_URL`: `https://your-backend-api.onrender.com/api`
   - `NEXT_PUBLIC_SITE_URL`: `https://your-domain.com` (or `https://panelverse.vercel.app`)
5. Click **Deploy**. Vercel will build the 22 static pages, sitemap, and robots.txt.

### Backend Deployment (Render / Railway / Fly.io)
1. In Render, select **New Web Service** and point to the repository.
2. Root Directory: **`backend`**.
3. Environment: **Node**.
4. Build Command: `npm install`
5. Start Command: `node server.js`
6. Configure Environment Variables in Render:
   - `NODE_ENV`: `production`
   - `PORT`: `5000` (or leave default for Render)
   - `MONGODB_URI`: Your MongoDB Atlas connection URI
   - `JWT_SECRET`: 64-character cryptographically secure string
   - `FRONTEND_URL`: `https://your-domain.com,https://panelverse.vercel.app`
   - `ADMIN_EMAIL`: Your primary admin login email
   - `ADMIN_PASSWORD`: Secure initial password
   - `RESEND_API_KEY`: Your live Resend API key
   - `EMAIL_FROM`: `onboarding@resend.dev` (or your verified domain sender)
   - `EMAIL_FROM_NAME`: `Preeti Chikkali (PANELVERSE)`
   - `OWNER_NOTIFICATION_EMAIL`: Your recipient email for notifications
7. Click **Create Web Service**. Health check endpoint is `/api/health`.

---

## 🔒 Phase 8 — Critical Security, Data Accuracy & Production Fixes

1. **Security Hardening & Cookie Authentication**:
   - Hardcoded admin credentials and fallback JWT secrets completely removed.
   - Migrated to pure `HttpOnly`, `SameSite: 'Lax'` (or `'None'` in cross-origin production), `Secure` cookies.
   - CSRF protection via double-submit `XSRF-TOKEN` cookie and `X-XSRF-TOKEN` request header.
   - `localStorage` JWT token storage completely eliminated from the client bundle.
   - Environment variables validated at startup; server securely halts if production secrets are missing.
   - `backend/src/scripts/createAdmin.js` script enforces idempotent admin creation without overwriting existing passwords.

2. **Database Safety & Idempotent Seeding**:
   - Destructive `deleteMany()` operations in `seed.js` replaced with non-destructive `updateOne(..., { $setOnInsert: ... }, { upsert: true })`.
   - Running seed scripts preserves administrative customizations while populating empty collections.

3. **100% Verified Resume Content**:
   - Replaced all placeholder and synthetic records with verified resume data for **Preeti Chikkali**:
     - **Education**: Sandip University, B.Tech in Computer Science & Engineering, CGPA 8.46/10 (Jun 2022 – May 2026), Nashik.
     - **Experience**: NerdTech Softwares LLC (Web Development), Denk Fabrik Tech Solutions (Full-Stack Intern), Unified Mentor Pvt. Ltd. (Full-Stack SDE Intern), Edustation (Full-Stack Intern).
     - **Projects**: HireMate (AI Job Matcher), Kalycor, NB Business Solutions, NerdTech, Gym Management System (GymPro), B-App (Smart Bill Tracker).
     - **Publication**: HireMate — Published in *IRJMETS*, Vol. 08, Issue 05, May 2026.
     - **Contact**: `chikkalipreeti08@gmail.com`, `+91 9309745225`, `github.com/08preeti`, `linkedin.com/in/preeti-chikkali`.
     - **Downloadable Resume**: Direct download link to `/preeti-chikkali-resume.pdf` located in `frontend/public`.

4. **Dynamic Section & Theme Pipeline**:
   - Public frontend dynamically consumes section order & visibility from `GET /api/portfolio/sections`.
   - Published theme tokens from `GET /api/portfolio/theme` dynamically set CSS custom properties on document root.

5. **Email Delivery Reliability**:
   - Simulated success removed from production code; provider failures are recorded accurately with `failed` status in MongoDB.
   - HTML injection prevented across all email template variable interpolations.

6. **Test Verification**:
   - `testPhase8.js`: 34/34 tests passed (100%).
   - `testEndpoints.js`: 17/17 tests passed (100%).
   - `testEmailPhase6.js`: 23/23 tests passed (100%).
   - Next.js production build: 22/22 static pages generated with 0 errors.

---

## 📋 Production Readiness Checklist

- [x] Strict JWT authentication with secure HTTP-only cookies and Authorization headers.
- [x] Single-administrator route guards (`verifyAdmin`).
- [x] Input sanitization and Zod schemas across contact and login forms.
- [x] Anti-bot honeypot field (`company_website`) to drop spam submissions silently.
- [x] Resend email delivery with automatic retry handling and failure tracking.
- [x] Complete CRUD interfaces for Profile, Experience, Projects, Skills, Publications, Certifications.
- [x] Theme Studio with live iframe viewport preview and draft/publish isolation.
- [x] Dynamic `sitemap.xml` and `robots.txt` generation.
- [x] JSON-LD Person and WebSite schema structured data.
- [x] Custom comic-styled 404 (`not-found.tsx`) and Error Boundary (`error.tsx`).
- [x] Keyboard navigation with accessible skip links (`#main-content`).
- [x] Graceful shutdown handling (`SIGTERM`/`SIGINT`) for cloud container environments.

Name - Preeti Iranna Chikkali 
