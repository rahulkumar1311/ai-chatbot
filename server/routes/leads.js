import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEADS_PATH = path.join(__dirname, '..', 'data', 'leads.json');

async function readLeads() {
  try {
    const raw = await fs.readFile(LEADS_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

router.post('/', async (req, res) => {
  try {
    const { name, phone, courseInterest = '', source = 'chat' } = req.body || {};

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const rawPhone = typeof phone === 'string' ? phone.trim() : '';
    const digitsOnly = rawPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      return res.status(400).json({ error: 'Please enter a valid name (at least 2 characters).' });
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    }

    const leads = await readLeads();
    const newLead = {
      id: `lead_${Date.now()}`,
      name: cleanName,
      phone: rawPhone,
      courseInterest: typeof courseInterest === 'string' ? courseInterest.trim() : '',
      source: typeof source === 'string' ? source : 'chat',
      createdAt: new Date().toISOString(),
    };

    leads.push(newLead);
    await fs.writeFile(LEADS_PATH, JSON.stringify(leads, null, 2), 'utf-8');

    return res.status(201).json({
      success: true,
      message: 'Dhanyavaad! Hamare counsellor jald hi aapse sampark karenge.',
      lead: { id: newLead.id, name: newLead.name },
    });
  } catch (err) {
    console.error('[POST /api/leads] Error:', err?.message || err);
    return res.status(500).json({
      error: 'Could not save your details right now. Please try again or reach us on WhatsApp.',
    });
  }
});

export default router;
