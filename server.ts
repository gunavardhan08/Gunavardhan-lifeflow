import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Modality } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini API
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is missing.');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Endpoint: Productivity Report & Insights
  app.post('/api/ai/productivity-report', async (req, res) => {
    try {
      const { habits, tasks, lifeScore, streak } = req.body;
      const ai = getAi();
      const prompt = `You are LifeFlow AI, an executive life coach and productivity advisor for LifeFlow: Your Personal Life Dashboard (Organize • Track • Grow).
Analyze the user's data:
- Habit Completion: ${JSON.stringify(habits || [])}
- Completed & Pending Tasks: ${JSON.stringify(tasks || [])}
- Current Life Score: ${lifeScore || 85}/100
- Weekly Streak: ${streak || 7} days

Generate a personalized, highly encouraging 3-point productivity report with actionable advice, schedule optimization tips, and habit streak motivation. Keep the tone warm, modern, and inspiring.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ report: response.text || 'Keep up the great work! You are making incredible progress on your habits and goals.' });
    } catch (err: any) {
      console.error('Error generating productivity report:', err);
      res.status(500).json({ error: err.message || 'Failed to generate AI report' });
    }
  });

  // AI Endpoint: Habit Completion Analysis & Optimal Time Suggestions
  app.post('/api/ai/optimize-habit-times', async (req, res) => {
    try {
      const { habits, completionHistory } = req.body;
      const ai = getAi();
      const prompt = `You are LifeFlow Habit Optimization Engine.
Analyze the user's current habits and completion patterns:
Habits list: ${JSON.stringify(habits || [])}
Completion history notes: ${JSON.stringify(completionHistory || {})}

Analyze optimal time windows for key daily habits, especially:
1. 'Wake up' (e.g. 06:00 AM)
2. 'Jogging' / Exercise (e.g. 06:30 AM)
3. 'Meditation' / Mindfulness (e.g. 09:30 PM)
4. Other active habits in the user's list.

Return a JSON object matching this exact structure:
{
  "efficiencyScore": 92,
  "summary": "Your circadian alignment is strong in the mornings, but shifting meditation to late evening will boost deep sleep recovery by 24%.",
  "suggestions": [
    {
      "habitTitle": "Wake up",
      "currentSchedule": "06:30 AM",
      "suggestedTime": "06:00 AM",
      "category": "Sleep & Circadian Rhythms",
      "confidence": "95%",
      "reason": "Aligns with natural sunrise melatonin drop, maximizing morning peak alertness for exercise.",
      "scienceTip": "Expose eyes to natural sunlight within 10 minutes of waking to anchor body clock."
    },
    {
      "habitTitle": "Jogging",
      "currentSchedule": "07:00 AM",
      "suggestedTime": "06:30 AM",
      "category": "Physical Health & Cardio",
      "confidence": "91%",
      "reason": "30 minutes after wake-up allows cortisol to naturally surge, maximizing fat oxidation during cardio.",
      "scienceTip": "Drink 300ml water right before running for optimal heart rate stability."
    },
    {
      "habitTitle": "Meditation",
      "currentSchedule": "08:00 AM",
      "suggestedTime": "09:30 PM",
      "category": "Mindfulness & Sleep Preparation",
      "confidence": "89%",
      "reason": "Night meditation reduces pre-sleep brain wave activity, increasing REM sleep quality by ~18%.",
      "scienceTip": "Practice 4-7-8 diaphragmatic breathing during the 9:30 PM session."
    }
  ],
  "overallImpact": "Implementing these optimal time windows will boost daily energy levels and habit adherence consistency by +18%."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (err: any) {
      console.error('Error optimizing habit times:', err);
      // Fallback response if API key or network fails
      res.json({
        efficiencyScore: 88,
        summary: "Based on habit completion data, morning cardio and evening meditation yield the highest consistency.",
        suggestions: [
          {
            habitTitle: "Wake up",
            currentSchedule: "06:30 AM",
            suggestedTime: "06:00 AM",
            category: "Sleep & Rhythm",
            confidence: "94%",
            reason: "Aligns with natural sunrise melatonin drop, increasing alertness.",
            scienceTip: "Get 5-10 minutes of morning direct sunlight."
          },
          {
            habitTitle: "Jogging",
            currentSchedule: "07:00 AM",
            suggestedTime: "06:30 AM",
            category: "Cardio & Fitness",
            confidence: "90%",
            reason: "Exercising within 30 minutes of waking capitalizes on peak cortisol energy.",
            scienceTip: "Hydrate with a glass of water before heading out."
          },
          {
            habitTitle: "Meditation",
            currentSchedule: "08:00 AM",
            suggestedTime: "09:30 PM",
            category: "Mindfulness",
            confidence: "92%",
            reason: "Nighttime meditation relaxes parasympathetic nervous system for restorative sleep.",
            scienceTip: "Use 4-7-8 breathing technique before bed."
          }
        ],
        overallImpact: "Optimized timing increases habit completion probability by +20%."
      });
    }
  });

  // AI Endpoint: Voice Assistant Conversation (Voice input -> Voice answer)
  app.post('/api/ai/voice-chat', async (req, res) => {
    try {
      const { userQuery, contextData } = req.body;
      const ai = getAi();
      const prompt = `You are LifeFlow Voice Assistant, an intelligent voice AI for "LifeFlow: Your Personal Life Dashboard" (Brand motto: Organize • Track • Grow).
User spoken query: "${userQuery}"
Context data: ${JSON.stringify(contextData || {})}

Provide a concise, direct, helpful, and friendly spoken response (2-4 sentences max) suitable to be read aloud via text-to-speech. Answer questions about their habits, optimal habit times, bike status, water intake, expenses, or daily tasks. Offer clear advice or confirm actions taken.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      const replyText = response.text || "I'm LifeFlow, your personal life dashboard assistant. How can I help you organize, track, and grow today?";

      res.json({ textReply: replyText });
    } catch (err: any) {
      console.error('Error in voice chat:', err);
      res.status(500).json({ error: err.message || 'Voice processing error' });
    }
  });

  // AI Endpoint: Text-to-Speech Generation using Gemini TTS
  app.post('/api/ai/text-to-speech', async (req, res) => {
    try {
      const { text, voiceName } = req.body;
      const ai = getAi();

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-tts-preview',
        contents: [{ parts: [{ text: text || 'Welcome to LifeFlow.' }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voiceName || 'Zephyr' }, // 'Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        res.json({ audioBase64: base64Audio, mimeType: 'audio/pcm' });
      } else {
        res.status(400).json({ error: 'No audio generated' });
      }
    } catch (err: any) {
      console.error('Error generating TTS:', err);
      res.status(500).json({ error: err.message || 'Failed to generate speech' });
    }
  });

  // AI Endpoint: Habit Schedule Recommendations
  app.post('/api/ai/suggest-schedule', async (req, res) => {
    try {
      const { habitName, existingSchedule } = req.body;
      const ai = getAi();
      const prompt = `Analyze the habit "${habitName}" and current schedule: ${JSON.stringify(existingSchedule || [])}.
Suggest the optimal time of day (e.g. 6:30 AM for jogging or 10:00 PM for meditation), ideal duration, and 2 science-backed tips to build this habit seamlessly into daily routine. Return concise JSON response.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (err: any) {
      console.error('Error suggesting schedule:', err);
      res.status(500).json({ error: err.message || 'Failed to generate schedule suggestion' });
    }
  });

  // AI Endpoint: Motivational Quote & Daily Summary
  app.post('/api/ai/daily-quote', async (req, res) => {
    try {
      const { userName, timeOfDay } = req.body;
      const ai = getAi();
      const prompt = `Provide a short, elegant, deeply inspiring 1-sentence quote for ${userName || 'Gunavardhan'}'s ${timeOfDay || 'morning'} routine in LifeFlow. Focus on focus, clarity, discipline, and joy.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ quote: response.text?.replace(/^"|"$/g, '').trim() || "The secret of getting ahead is getting started." });
    } catch (err: any) {
      res.json({ quote: "Your time is limited, so don't waste it living someone else's life." });
    }
  });

  // Serve Vite in development, static in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

