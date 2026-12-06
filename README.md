# Sharma Classes — AI Counsellor Web App (Demo)

A complete, production-quality AI chatbot web application built for **Sharma Classes** (Jamui, Bihar — demo data), featuring a React + Vite + Tailwind CSS frontend and an Express + Google Gemini (`gemini-2.0-flash`) backend proxy.

> **Note:** All institute data (courses, fees, timings, faculty, contact, FAQs) lives in `server/data/knowledge.json` and is clearly marked as editable demo data. Nothing is hardcoded in the frontend.

---

## Folder Structure

```text
ai-chatbot/
├── README.md
├── .gitignore
├── package.json               # Root helper scripts (concurrently)
├── client/                    # React + Vite + Tailwind CSS frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js         # Proxies /api/* to Express on port 5000
│   ├── tailwind.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx            # Routes: "/" (Landing + Widget), "/chat" (Full-Page View)
│       ├── context/ChatContext.jsx
│       ├── components/        # Hero, ChatWidget, ChatPage, ChatWindow, LeadForm, etc.
│       ├── lib/api.js
│       └── styles/index.css
└── server/                    # Node.js + Express backend (keeps Gemini key secret)
    ├── package.json
    ├── .env.example
    ├── index.js
    ├── routes/
    │   ├── chat.js            # POST /api/chat
    │   └── leads.js           # POST /api/leads
    └── data/
        ├── knowledge.json     # Editable institute knowledge base
        └── leads.json         # Auto-created when leads are submitted (git-ignored)
```

---

## Setup & Installation

### 1. Install dependencies
From the root `ai-chatbot/` folder:
```bash
npm run install:all
```
*(Or install individually in `server/` and `client/` using `npm install`.)*

### 2. Configure your Gemini API key
Copy `server/.env.example` to `server/.env`:
```bash
cp server/.env.example server/.env
```
*(On Windows PowerShell: `Copy-Item server\.env.example server\.env`)*

Open `server/.env` and set your Google Gemini API key:
```env
GEMINI_API_KEY=your_actual_gemini_api_key
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

---

## Running the App

### Option A: Run both Frontend & Backend together (Recommended)
From `ai-chatbot/`:
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Full-page chat view: `http://localhost:5173/chat`
- Backend API: `http://localhost:5000`

### Option B: Run Frontend and Backend in separate terminals
Terminal 1 (Backend):
```bash
cd server
npm run dev
```
Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

---

## How to Customize Institute Data (`knowledge.json`)

Edit `server/data/knowledge.json` directly — **no code changes required**:
- **`institute`**: Name, tagline, city, hero CTA text, and 3 trust badges.
- **`contact`**: Phone, WhatsApp number (used in the `wa.me` header button), prefilled WhatsApp message, email, address, office hours.
- **`courses` & `batches`**: Course names, subjects, monthly fees, and Morning/Evening batch slots.
- **`faculty`, `admissionProcess`, `documentsRequired`, `discounts`, `faqs`**: All used both in the UI and as the Gemini AI counsellor's sole knowledge source.
- **`quickReplies`**: Quick-reply suggestion chips shown above the chat input.

Changes take effect immediately on the next API request / page refresh.

---

## Key Features Implemented

- **Single Shared Chat State (`ChatContext`)**: Switching between the landing-page floating widget (`/`) and the full-page view (`/chat`) preserves the full conversation and `localStorage` history.
- **Strict Knowledge Grounding & Language Matching**: `gemini-2.0-flash` answers only from `knowledge.json` and automatically matches English, Devanagari Hindi, or Roman Hinglish.
- **Conversation Memory**: Sends the last 10 messages as context on each chat request.
- **Lead Capture**: After 3 bot replies, gently displays an inline callback form once and saves submissions to `server/data/leads.json`.
- **WhatsApp Handover & Graceful Error Handling**: Always-visible `wa.me` button in the chat header, dark mode toggle, animated typing indicator, and friendly retry card on API errors.
