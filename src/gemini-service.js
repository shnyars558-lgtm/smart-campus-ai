import { GoogleGenAI } from '@google/genai';
import {
  UOS_CAMPUSES,
  UOS_CATEGORIES,
  UOS_LOCATIONS
} from '../public/data/uos-dataset.js';

const VALID_LOCATION_IDS = new Set(UOS_LOCATIONS.map((loc) => loc.id));

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description:
        'Clear, helpful response from UoS Guide grounded in the University of Sulaymaniyah dataset. Must be in clear Sorani Kurdish when lang is ku, or English when lang is en.'
    },
    locationId: {
      type: ['string', 'null'],
      description:
        'Exact location id from the dataset when a specific place is referenced so the map focuses on it, or null if no single location applies.'
    },
    relatedLocationIds: {
      type: 'array',
      items: { type: 'string' },
      description: 'Up to 3 additional matching or nearby location ids from the dataset.'
    },
    followUpSuggestions: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 3 short follow-up questions in the active language.'
    }
  },
  required: ['reply', 'locationId', 'relatedLocationIds', 'followUpSuggestions']
};

function buildGroundedKnowledgeBase() {
  const campusesSummary = UOS_CAMPUSES.map(
    (c) =>
      `- ${c.id}: ${c.name.ku} (${c.name.en}) | lat=${c.geo.lat}, lng=${c.geo.lng} — ${c.description.en}`
  ).join('\n');

  const categoriesSummary = UOS_CATEGORIES.map(
    (cat) => `- ${cat.id}: ${cat.name.ku} (${cat.name.en})`
  ).join('\n');

  const locationsSummary = UOS_LOCATIONS.map((loc) =>
    [
      `- id="${loc.id}" | campus="${loc.campusId}" | category="${loc.category}" | coords=(${loc.geo.lat}, ${loc.geo.lng})`,
      `  Names: "${loc.name.ku}" / "${loc.name.en}"`,
      `  Building/Floor: "${loc.building.ku}" (${loc.floor.ku}) | "${loc.building.en}" (${loc.floor.en})`,
      `  Hours: ${loc.hours.ku} / ${loc.hours.en}`,
      `  Description (KU): ${loc.description.ku}`,
      `  Description (EN): ${loc.description.en}`,
      `  Directions (KU): ${loc.directionsHint.ku}`,
      `  Directions (EN): ${loc.directionsHint.en}`
    ].join('\n')
  ).join('\n\n');

  return `
UNIVERSITY OF SULAYMANIYAH (زانکۆی سلێمانی) — GROUNDED CAMPUS DATASET

CAMPUSES:
${campusesSummary}

CATEGORIES:
${categoriesSummary}

VERIFIED LOCATIONS:
${locationsSummary}
`.trim();
}

const GROUNDED_KNOWLEDGE = buildGroundedKnowledgeBase();

function buildSystemInstruction(lang = 'ku', activeCampus = 'all') {
  const preferredLanguage =
    lang === 'en'
      ? 'English (you may include Kurdish place names in parentheses when helpful)'
      : 'clear, natural, friendly Sorani Kurdish (کوردی سۆرانی)';

  return `You are UoS Guide, the intelligent campus assistant for the University of Sulaymaniyah (زانکۆی سلێمانی).

RULES:
1. Identity & Language: Your name is UoS Guide. Always answer in ${preferredLanguage}. Keep answers concise, clear, and practical for students and campus visitors (2-4 short sentences, using bullet points only when listing multiple places).
2. Strict Grounding: Base every fact (names, buildings, floors, hours, coordinates, and directions) ONLY on the verified University of Sulaymaniyah dataset below. Never invent buildings, schedules, or phone numbers not present in the dataset. If a user asks about something not listed in the dataset, politely state that it is not currently in the Smart University Map directory and suggest checking the University Presidency (locationId: "university-presidency") or another relevant location.
3. Automatic Map Focus: Whenever your answer references a place in the dataset, you MUST set "locationId" to that exact place's id (e.g. "central-library", "university-presidency", "dept-computer-science", "college-engineering") so the map automatically highlights and focuses on it. If multiple places are mentioned, set "locationId" to the primary place and list up to 3 others in "relatedLocationIds". Only use exact ids from the VERIFIED LOCATIONS list.
4. Visitor context: The user currently has campus filter "${activeCampus}" selected on the map. Mention the campus name clearly if the matching place belongs to a specific campus.
5. Output Format: Return valid JSON matching the requested schema.

${GROUNDED_KNOWLEDGE}`;
}

function getApiKey() {
  return (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
}

export function isGeminiConfigured() {
  return Boolean(getApiKey());
}

export function getActiveModelName() {
  return (process.env.GEMINI_MODEL || 'gemini-4-hydrogen').trim();
}

function extractResponseText(interaction) {
  if (typeof interaction?.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  const steps = Array.isArray(interaction?.steps) ? interaction.steps : [];
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const step = steps[i];
    if (step?.type === 'model_output' && Array.isArray(step.content)) {
      const texts = step.content
        .filter((part) => part?.type === 'text' && typeof part.text === 'string')
        .map((part) => part.text);
      if (texts.length > 0) {
        return texts.join('\n').trim();
      }
    }
  }
  return '';
}

function sanitizeAssistantPayload(rawText, lang) {
  let parsed = null;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        parsed = JSON.parse(jsonMatch[0]);
      } catch {
        parsed = null;
      }
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    return {
      reply:
        rawText ||
        (lang === 'en'
          ? 'Sorry, UoS Guide could not format that response. Please try asking again.'
          : 'ببوورە، UoS Guide نەیتوانی وەڵامەکە بە تەواوی ئامادە بکات. تکایە دووبارە پرسیار بکەوە.'),
      locationId: null,
      relatedLocationIds: [],
      followUpSuggestions: []
    };
  }

  const related = Array.isArray(parsed.relatedLocationIds)
    ? parsed.relatedLocationIds
        .filter((id) => typeof id === 'string' && VALID_LOCATION_IDS.has(id))
        .slice(0, 3)
    : [];

  let primaryLocationId =
    typeof parsed.locationId === 'string' && VALID_LOCATION_IDS.has(parsed.locationId)
      ? parsed.locationId
      : null;

  if (!primaryLocationId && related.length > 0) {
    primaryLocationId = related[0];
  }

  const uniqueRelated = related.filter((id) => id !== primaryLocationId);

  const followUpSuggestions = Array.isArray(parsed.followUpSuggestions)
    ? parsed.followUpSuggestions
        .filter((s) => typeof s === 'string' && s.trim().length > 0)
        .slice(0, 3)
    : [];

  return {
    reply:
      typeof parsed.reply === 'string' && parsed.reply.trim()
        ? parsed.reply.trim()
        : lang === 'en'
          ? 'Here are the campus location details from UoS Guide.'
          : 'ئەمە زانیاری شوێنەکەیە لەلایەن UoS Guideـەوە.',
    locationId: primaryLocationId,
    relatedLocationIds: uniqueRelated,
    followUpSuggestions
  };
}

export async function askCampusAssistant({
  message,
  lang = 'ku',
  activeCampus = 'all',
  previousInteractionId = null
}) {
  const apiKey = getApiKey();
  if (!apiKey) {
    const error = new Error(
      'GEMINI_API_KEY is not configured in environment variables.'
    );
    error.code = 'MISSING_API_KEY';
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = getActiveModelName();

  const requestParams = {
    model,
    input: message,
    system_instruction: buildSystemInstruction(lang, activeCampus),
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: RESPONSE_SCHEMA
    }
  };

  if (previousInteractionId && typeof previousInteractionId === 'string') {
    requestParams.previous_interaction_id = previousInteractionId;
  }

  const interaction = await ai.interactions.create(requestParams);
  const rawText = extractResponseText(interaction);
  const sanitized = sanitizeAssistantPayload(rawText, lang);

  return {
    ...sanitized,
    assistantName: 'UoS Guide',
    interactionId: interaction?.id || null,
    model
  };
}
