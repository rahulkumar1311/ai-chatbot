import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import chatRouter from './routes/chat.js';
import leadsRouter from './routes/leads.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KNOWLEDGE_PATH = path.join(__dirname, 'data', 'knowledge.json');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const extraOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    'https://ai-chatbot-chi-orcin-65.vercel.app',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    ...extraOrigins,
  ])
);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

// Apply CORS before all routes (including preflight OPTIONS)
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.get('/api/knowledge', async (_req, res) => {
  try {
    const raw = await fs.readFile(KNOWLEDGE_PATH, 'utf-8');
    const data = JSON.parse(raw);
    return res.json(data);
  } catch (err) {
    console.error('[GET /api/knowledge] Error:', err?.message || err);
    return res.status(500).json({ error: 'Unable to load institute knowledge base.' });
  }
});

app.use('/api/chat', chatRouter);
app.use('/api/leads', leadsRouter);

app.listen(PORT, () => {
  console.log(`Sharma Classes API server running on http://localhost:${PORT}`);
});

export default app;
