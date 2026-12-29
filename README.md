# The Prime Classes — Full MERN Stack Website Redesign

A complete UI/UX redesign of **theprimeclasses.com** built on the **MERN Stack** (**MongoDB + Express.js + React + Node.js**) while preserving all original content, navigation, flows, pipelines, and interactive substates.

## Stack

- **MongoDB 7** (`mongoose` ODM, running locally via Docker `prime-classes-mongo` on `127.0.0.1:27017` with automatic graceful fallback if MongoDB is stopped)
- **Express.js 4** + **Node.js 22** REST API (`/api/*`) + production static SPA serving
- **React 18** + **Vite 6** + **React Router 7** + **Lucide React**
- **Vanilla CSS Design System** (`Plus Jakarta Sans` + `Instrument Serif` italic accents + `Noto Sans Devanagari`)

## Quick Start

```bash
# 1. Start MongoDB (already running via container `prime-classes-mongo`)
docker compose up -d

# 2. Install dependencies
npm run install:all

# 3. Seed MongoDB collections (15 courses, 24 products, 12 videos, 6 notices, 15 FAQs, 6 blog posts)
npm run seed

# 4a. Run development mode (Express :5000 + Vite HMR :5173)
npm run dev

# 4b. Or build & serve unified production MERN server on :5000
npm run build
npm start
```

## Key API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Server & MongoDB connection status |
| `GET` | `/api/site-data` | Meta, notices, selections growth (2020–26), target exams, videos, reviews, FAQs, gallery |
| `GET` | `/api/courses` | Offline & online courses (filterable by `?category=&exam=`) |
| `GET` | `/api/products` | 2-step filtered books & merchandise (`?exam=&type=&channel=`) |
| `GET` | `/api/results` | Verified stats & filterable video testimonials (`?examGroup=`) |
| `GET` | `/api/blog` / `/api/blog/:slug` | Exam guides & full articles |
| `GET` | `/api/faqs` | Bilingual FAQs (`?lang=en\|hi`) |
| `GET` | `/api/pincode/:pin` | Auto-city lookup for Admission Enquiry Step 2 |
| `POST` | `/api/enquiries` | 3-step Wizard, Contact Us & Chat drawer enquiries (persisted in MongoDB) |
| `POST` | `/api/scholarships` | Regular Scholarship & Mega Scholarship Test 2027 registrations (returns `MST27-` / `SCH27-` ID) |
| `POST` | `/api/orders` | Study material & merchandise order enquiries |
| `POST` | `/api/newsletter` | Footer exam-alerts subscription |
| `POST` | `/api/applications` | Career department applications |
