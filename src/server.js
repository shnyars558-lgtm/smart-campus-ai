import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  UOS_CAMPUSES,
  UOS_CATEGORIES,
  UOS_LOCATIONS
} from '../public/data/uos-dataset.js';
import {
  askCampusAssistant,
  getActiveModelName,
  isGeminiConfigured
} from './gemini-service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const LEAFLET_DIST_DIR = path.join(ROOT_DIR, 'node_modules', 'leaflet', 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));
app.use('/vendor/leaflet', express.static(LEAFLET_DIST_DIR));
app.use(express.static(PUBLIC_DIR));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    app: 'Smart University Map',
    project: 'smart-campus-ai',
    assistantName: 'UoS Guide',
    geminiConfigured: isGeminiConfigured(),
    model: getActiveModelName(),
    campusesCount: UOS_CAMPUSES.length,
    locationsCount: UOS_LOCATIONS.length
  });
});

app.get('/api/locations', (req, res) => {
  const campus = typeof req.query.campus === 'string' ? req.query.campus : 'all';
  const category = typeof req.query.category === 'string' ? req.query.category : 'all';
  const query = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const filtered = UOS_LOCATIONS.filter((loc) => {
    if (campus !== 'all' && loc.campusId !== campus) return false;
    if (category !== 'all' && loc.category !== category) return false;
    if (!query) return true;

    const haystack = [
      loc.id,
      loc.name.ku,
      loc.name.en,
      loc.shortName.ku,
      loc.shortName.en,
      loc.description.ku,
      loc.description.en,
      loc.building.ku,
      loc.building.en,
      ...(loc.tags?.ku || []),
      ...(loc.tags?.en || [])
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  res.json({
    campuses: UOS_CAMPUSES,
    categories: UOS_CATEGORIES,
    locations: filtered
  });
});

app.post('/api/assistant', async (req, res) => {
  const { message, lang = 'ku', activeCampus = 'all', previousInteractionId } =
    req.body || {};

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      error: 'INVALID_REQUEST',
      message:
        lang === 'en'
          ? 'Please enter a question for UoS Guide.'
          : 'تکایە پرسیارێک بۆ UoS Guide بنووسە.'
    });
  }

  const trimmedMessage = message.trim().slice(0, 800);

  if (!isGeminiConfigured()) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY_MISSING',
      message:
        lang === 'en'
          ? 'UoS Guide needs a Gemini API key. Set GEMINI_API_KEY in your .env file and restart the server.'
          : 'بۆ کارپێکردنی UoS Guide، تکایە GEMINI_API_KEY لە فایلی .env دابنێ و سێرڤەرەکە پێبکەرەوە.'
    });
  }

  try {
    const result = await askCampusAssistant({
      message: trimmedMessage,
      lang: lang === 'en' ? 'en' : 'ku',
      activeCampus: typeof activeCampus === 'string' ? activeCampus : 'all',
      previousInteractionId:
        typeof previousInteractionId === 'string' ? previousInteractionId : null
    });

    return res.json(result);
  } catch (err) {
    console.error('[UoS Guide Error]:', err);
    return res.status(502).json({
      error: 'GEMINI_REQUEST_FAILED',
      message:
        lang === 'en'
          ? 'UoS Guide could not reach Gemini right now. Please verify your API key and try again.'
          : 'لە ئێستادا UoS Guide نەیتوانی پەیوەندی بە Gemini بکات. تکایە دڵنیابە لە کلیلەکە و دووبارە هەوڵبدەرەوە.'
    });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(
    `Smart University Map (smart-campus-ai) running at http://localhost:${PORT}`
  );
  console.log(
    `UoS Guide status: ${isGeminiConfigured() ? `Configured (${getActiveModelName()})` : 'GEMINI_API_KEY not set'}`
  );
});
