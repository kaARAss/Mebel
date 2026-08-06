import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Gemini AI client lazily initialized
  let aiClient: GoogleGenAI | null = null;
  function getAiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not configured');
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'AESTHETICA' });
  });

  // AI Architectural & Interior Consultation Route
  app.post('/api/consultation', async (req, res) => {
    try {
      const { category, roomDimensions, materialPreferences, hardware, lighting, userNotes } = req.body;

      const ai = getAiClient();
      const prompt = `You are a world-class principal architect and interior designer at AESTHETICA (Aurelian Form), an elite luxury bespoke furniture house specializing in dark walnut, smoked oak, calacatta marble, and architectural steel.
      
User Request Details:
- Furniture Category: ${category || 'Walk-in Wardrobe / Custom Furniture'}
- Room Dimensions & Layout: ${roomDimensions || 'Standard master suite'}
- Preferred Primary Materials: ${materialPreferences || 'Dark Walnut Veneer, Calacatta Marble'}
- Hardware Finish: ${hardware || 'Brushed Matte Graphite Brass'}
- Lighting & Ambience: ${lighting || 'Integrated Warm 2700K LED Channels'}
- Specific Notes / Wishlist: ${userNotes || 'Looking for minimalist luxury with hidden compartments and optimal ergonomics'}

Please provide an architectural proposal in Russian (matching AESTHETICA's voice: refined, authoritative, poetic yet technically precise). Return a JSON object with the following fields:
1. "architecturalConcept": A short, elegant 2-3 sentence concept description.
2. "recommendedMaterials": Array of 3-4 specific high-end material recommendations with reasoning.
3. "layoutHighlights": Array of 3-4 structural and lighting design recommendations.
4. "estimatedPriceRange": An estimated starting price range in USD (e.g., "$28,000 – $42,000").
5. "nextSteps": A brief summary of how AESTHETICA's craftsmen will proceed from 3D design to precision installation.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const responseText = response.text || '{}';
      let parsed = {};
      try {
        parsed = JSON.parse(responseText);
      } catch (err) {
        parsed = {
          architecturalConcept: responseText,
          estimatedPriceRange: "$25,000 – $45,000",
        };
      }

      res.json({ success: true, proposal: parsed });
    } catch (error: any) {
      console.error('Error generating architectural consultation:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate architectural consultation.',
        fallbackProposal: {
          architecturalConcept: "Архитектурная точность и геометрия. Синтез тёмного ореха, полированной графитовой латуни и световых линий.",
          recommendedMaterials: ["Американский тёмный орех (книжная фанеровка)", "Матовая графитовая латунь", "Встроенные LED профили 2700K"],
          layoutHighlights: ["Модульная островная консоль с кожей", "Скрытая система выдвижения с доводчиками", "Шовное сопряжение фасадов"],
          estimatedPriceRange: "$28,000 – $42,000",
          nextSteps: "Наш главный архитектор свяжется с вами для выезда на замер и подготовки 3D-визуализации."
        }
      });
    }
  });

  // Save Quote Request Endpoint
  const quotesStore: any[] = [];
  app.post('/api/quote-request', (req, res) => {
    const quote = {
      id: `EST-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...req.body,
    };
    quotesStore.unshift(quote);
    res.json({ success: true, quoteId: quote.id, message: 'Запрос на расчёт успешно принят' });
  });

  app.get('/api/quote-requests', (_req, res) => {
    res.json({ success: true, quotes: quotesStore });
  });

  // Vite development middleware vs Static Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AESTHETICA] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
