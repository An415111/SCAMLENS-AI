# ScamLens AI

**Detect. Understand. Stay Safe.**

ScamLens AI is a bright, modern, full-stack AI-powered digital safety platform built for the **Embarko Student Challenge**. It helps students, working professionals, parents, senior citizens, online shoppers, and job seekers recognize suspicious messages, phishing attempts, lookalike URLs, and fake job offers using plain-language explanations.

---

## Features

- **Landing Page** — Clean SaaS design, custom animated UI illustration, interactive sample scan previews, trust highlights (no fabricated statistics), FAQ, and responsive navigation.
- **AI Message Scanner** — Powered by Google Gemini on the backend with structured JSON output, highlighted warning phrases, heuristic risk score (0–100), reassuring signs, recommended actions, Copy Report, PDF export, and opt-in Save to History.
- **URL Safety Checker** — Deterministic offline URL parser & structural risk engine (HTTPS, IP host, URL shorteners, punycode, misleading subdomains, character substitutions, suspicious TLDs, phishing keywords, risky extensions) plus optional Gemini plain-language explanation. **Never visits or fetches untrusted URLs.**
- **Email & Job Offer Analyzer** — Tailored for students and job seekers to spot upfront payment demands, instant-hire pressure, impersonation, and free-webmail recruiters, plus generated recruiter verification questions and a **"Before You Accept an Offer"** checklist.
- **Multilingual AI Safety Assistant** — Conversational guidance supporting **English**, **Hindi (हिन्दी)**, and **Marathi (मराठी)** with suggested prompts and strict safety guardrails.
- **Scam Awareness Academy** — 8 searchable educational modules with fictional examples, warning signs, prevention tips, knowledge checks, and an interactive 8-question quiz.
- **Dashboard & Analytics** — Real Recharts visualizations (Weekly Activity, Risk Distribution, Category Distribution) computed strictly from actual saved scan data.
- **Scan History** — Search, type/risk filters, newest/oldest sorting, full report modal, individual deletion, clear all with confirmation, and CSV export. Raw content is **not** stored by default (explicit per-scan opt-in).
- **Authentication & Settings** — Supabase Auth (register, login, logout, password strength validation, visibility toggle, forgot password, protected routes), profile management, language & notification preferences, privacy controls, and data deletion.
- **Guest Mode** — Visitors can try all scanners, the AI assistant, and the Safety Academy immediately without creating an account.

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, Framer Motion, Recharts, Lucide React, jsPDF, React Router 7, `@supabase/supabase-js`
- **Backend:** Node.js (ESM), Express 4, `@google/generative-ai`, Helmet, CORS, `express-rate-limit`
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS)

---

## Project Structure

```text
SCAMLENS-AI/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── components/      # Reusable UI, charts, gauges, report, modals
│       ├── config/          # Supabase public client
│       ├── context/         # Auth, ScanHistory, Toast contexts
│       ├── data/            # Academy modules, quiz, sample previews, tips
│       ├── layouts/         # PublicLayout, DashboardLayout
│       ├── pages/           # All 10+ application pages
│       ├── services/        # API & history persistence layer
│       ├── styles/          # Tailwind & design tokens
│       └── utils/           # Formatters, CSV & PDF export
├── server/                  # Express + Gemini API backend
│   ├── config/              # Env loader & Gemini SDK init
│   ├── controllers/         # Analyze & Assistant controllers
│   ├── middleware/          # Rate limiting, validation, error handling
│   ├── routes/              # /api/health, /api/analyze/*, /api/assistant/*
│   ├── services/            # Gemini integration & deterministic URL analyzer
│   ├── utils/               # Sanitization, schema validation, prompts
│   └── server.js            # Production static server + API entry point
├── supabase/
│   ├── schema.sql           # Tables, indexes, triggers, deletion RPC
│   └── policies.sql         # Strict Row Level Security policies
├── .env.example
├── package.json
└── README.md
```

---

## Environment Variables

Copy `.env.example` to `.env` (or configure directly in your hosting platform's environment settings):

| Variable | Where Used | Required | Description |
|---|---|---|---|
| `PORT` | Server | No (default `5000`) | Backend HTTP port |
| `NODE_ENV` | Server | Recommended (`production`) | Runtime environment |
| `GEMINI_API_KEY` | **Server ONLY** | Yes (for live AI) | Google Gemini API key from Google AI Studio |
| `GEMINI_MODEL` | Server | No (default `gemini-2.5-flash`) | Gemini model name |
| `CORS_ORIGIN` | Server | Recommended | Comma-separated allowed frontend origins |
| `VITE_API_BASE_URL` | Client | Optional | Backend URL (`http://localhost:5000` in dev; leave empty for same-origin production) |
| `VITE_SUPABASE_URL` | Client | Yes (for Auth/Cloud DB) | Public Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Client | Yes (for Auth/Cloud DB) | Public Supabase `anon` key (**never** use `service_role`!) |

> **Security Note:** Never expose `GEMINI_API_KEY` or Supabase `service_role` keys in frontend code or commit `.env` files to Git.

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm run install:all
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in `GEMINI_API_KEY`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_ANON_KEY` as needed.

3. **Set up Supabase Database**
   - Open your Supabase project → **SQL Editor**.
   - Run the contents of `supabase/schema.sql`.
   - Run the contents of `supabase/policies.sql`.

4. **Start development servers**
   In terminal 1:
   ```bash
   npm run dev:server
   ```
   In terminal 2:
   ```bash
   npm run dev:client
   ```
   Visit `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Server & Gemini configuration health check |
| `POST` | `/api/analyze/message` | AI analysis of suspicious messages |
| `POST` | `/api/analyze/url` | Offline deterministic URL check + AI explanation |
| `POST` | `/api/analyze/email` | AI analysis of emails & job/internship offers |
| `POST` | `/api/assistant/chat` | Multilingual safety assistant (`en`, `hi`, `mr`) |

---

## Production Build & Embarko Deployment

This repository is structured to run seamlessly as a single production service:

1. Build the React frontend:
   ```bash
   npm run build
   ```
2. Start the Express server (serves both `/api/*` and `client/dist` SPA routes automatically):
   ```bash
   npm start
   ```
3. Configure `GEMINI_API_KEY`, `NODE_ENV=production`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `CORS_ORIGIN` in the deployment platform (leave `VITE_API_BASE_URL` blank for same-origin serving).

---

## Responsible Use Disclaimer

ScamLens AI provides AI-generated heuristic guidance to help users recognize potential digital threats. It does not guarantee fraud detection or certify any message, sender, or website as safe. Always independently verify important communications. If you experience online financial fraud in India, promptly contact your bank via official channels and report it through official government cybercrime reporting channels.
