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
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: [CLIENT_ORIGIN, 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST'],
  })
);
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
