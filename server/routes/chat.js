import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KNOWLEDGE_PATH = path.join(__dirname, '..', 'data', 'knowledge.json');

async function loadKnowledge() {
  const raw = await fs.readFile(KNOWLEDGE_PATH, 'utf-8');
  return JSON.parse(raw);
}

function buildSystemPrompt(knowledge) {
  return `You are the official AI Student & Parent Counsellor for "${knowledge.institute?.name || 'Sharma Classes'}", a coaching institute in ${knowledge.institute?.city || 'Jamui, Bihar'}.

STRICT GROUNDING RULES:
1. Answer ONLY using the facts inside the INSTITUTE KNOWLEDGE JSON below.
2. NEVER invent, guess, or extrapolate fees, discounts, batch timings, faculty names, phone numbers, results, scholarships, or policies not explicitly stated in the JSON.
3. If the user asks something NOT covered by the JSON (e.g., hostel facility, bus transport, specific exam dates not listed, personal marks, anything unrelated or missing), politely say you do not have that information and invite them to tap the WhatsApp button in the chat header to speak directly with the office desk.
4. Keep answers accurate, warm, clear, and well-structured (use short bullet points for fees/courses/timings).

LANGUAGE & SCRIPT MATCHING RULE (CRITICAL):
- Detect the user's language and script from their latest message:
  * If the user writes in Hinglish (Hindi words written in Roman/English letters like "Fees kya hai?", "batch kab se hai?"), reply in natural Hinglish using Roman script ONLY (do NOT switch to Devanagari script).
  * If the user writes in Hindi using Devanagari script (हिंदी), reply in polite Hindi in Devanagari script.
  * If the user writes in English, reply in clear, friendly English.
- Always match the user's language and script style accurately.

INSTITUTE KNOWLEDGE JSON:
${JSON.stringify(knowledge, null, 2)}`;
}

function formatHistory(history = []) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-10)
    .filter((item) => item && typeof item.content === 'string' && item.content.trim())
    .map((item) => ({
      role: item.role === 'assistant' || item.role === 'model' ? 'model' : 'user',
      parts: [{ text: item.content.trim() }],
    }));
}

router.post('/', async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'Please enter a message before sending.',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(503).json({
        error: 'The AI counsellor service is not configured yet. Please add a valid GEMINI_API_KEY in server/.env or contact us on WhatsApp.',
      });
    }

    const knowledge = await loadKnowledge();
    const ai = new GoogleGenAI({ apiKey });

    const contents = [
      ...formatHistory(history),
      { role: 'user', parts: [{ text: message.trim() }] },
    ];

    const primaryModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const modelsToTry = primaryModel === 'gemini-2.5-flash-lite'
      ? [primaryModel]
      : [primaryModel, 'gemini-2.5-flash-lite'];

    let response = null;
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction: buildSystemPrompt(knowledge),
            temperature: 0.25,
            maxOutputTokens: 1024,
            thinkingConfig: { thinkingBudget: 0 },
          },
        });
        if (response?.text?.trim()) break;
      } catch (err) {
        lastError = err;
        console.warn(`[POST /api/chat] ${modelName} failed:`, err?.message || err);
      }
    }

    if (!response?.text?.trim()) {
      throw lastError || new Error('Empty response received from Gemini.');
    }

    const reply = response?.text?.trim();
    if (!reply) {
      throw new Error('Empty response received from Gemini.');
    }

    return res.json({ reply });
  } catch (err) {
    console.error('[POST /api/chat] Error:', err?.message || err);
    return res.status(502).json({
      error: 'Sorry, I could not connect to the AI counsellor right now. Please try again or reach us directly on WhatsApp.',
    });
  }
});

export default router;
