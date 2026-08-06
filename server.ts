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
    res.json({ status: 'ok', brand: 'Мебель Мир' });
  });

  // AI Architectural & Interior Consultation Route
  app.post('/api/consultation', async (req, res) => {
    try {
      const { category, roomDimensions, materialPreferences, hardware, lighting, userNotes } = req.body;

      const ai = getAiClient();
      const prompt = `You are a principal interior designer at "Мебель Мир", a premier Russian bespoke furniture & carpentry manufacturer based in St. Petersburg (ул. Химиков, 28) and Moscow.

User Request Details:
- Category: ${category || 'Кухня / Гардеробная'}
- Dimensions / Room Size: ${roomDimensions || 'Стандартные габариты'}
- Preferred Materials: ${materialPreferences || 'Шпон ореха / Мрамор / Дуб'}
- Hardware: ${hardware || 'Австрийская фурнитура Blum Legrabox'}
- Lighting: ${lighting || 'Скрытая LED подсветка'}
- Notes: ${userNotes || 'Индивидуальный заказ'}

Please provide a tailored architectural proposal in Russian matching "Мебель Мир"'s brand voice (professional, precise, welcoming). Return a JSON object with:
1. "architecturalConcept": Concept summary (2-3 sentences).
2. "recommendedMaterials": Array of 3-4 specific materials.
3. "layoutHighlights": Array of 3-4 design & ergonomic highlights.
4. "estimatedPriceRange": Calculated estimate in RUSSIAN RUBLES (₽), e.g. "от 1 850 000 до 2 950 000 ₽" based realistically on the size/materials requested.
5. "disclaimer": Must be exactly: "*Обратите внимание: стоимость является предварительной AI-оценкой и может отличаться от итоговой сметы после выезда замерщика и создания 3D-проекта."
6. "nextSteps": Brief next steps for measurement in St. Petersburg / Moscow.`;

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
          estimatedPriceRange: "от 1 950 000 до 3 200 000 ₽",
          disclaimer: "*Обратите внимание: стоимость является предварительной AI-оценкой и может отличаться от итоговой сметы после замера.",
        };
      }

      res.json({ success: true, proposal: parsed });
    } catch (error: any) {
      console.error('Error generating architectural consultation:', error);

      // Dynamic fallback estimation based on user inputs
      const textSeed = `${req.body?.category || ''}${req.body?.roomDimensions || ''}${req.body?.materialPreferences || ''}`;
      let basePrice = 1400000;
      if (textSeed.length > 0) {
        let charSum = 0;
        for (let i = 0; i < textSeed.length; i++) charSum += textSeed.charCodeAt(i);
        basePrice += (charSum % 18) * 150000;
      }
      if (req.body?.category?.toLowerCase().includes('кухня')) basePrice += 800000;
      if (req.body?.materialPreferences?.toLowerCase().includes('мрамор')) basePrice += 600000;

      const maxPrice = Math.round(basePrice * 1.45);

      res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate architectural consultation.',
        fallbackProposal: {
          architecturalConcept: `Проект «Мебель Мир» (${req.body?.category || 'Индивидуальная мебель'}): гармония фактур, премиальные доводчики и выверенная эргономика.`,
          recommendedMaterials: ["Американский тёмный орех", "Кварцевый агломерат / Мрамор", "Анодированный алюминий"],
          layoutHighlights: ["Скрытые петли с доводчиками Blum", "Теплая светодиодная подсветка 2700K", "Бесшовный монтаж фасадов"],
          estimatedPriceRange: `от ${basePrice.toLocaleString('ru-RU')} до ${maxPrice.toLocaleString('ru-RU')} ₽`,
          disclaimer: "*Обратите внимание: стоимость является предварительной AI-оценкой и может отличаться от итоговой сметы после замера и согласования спецификации.",
          nextSteps: "Инженер «Мебель Мир» свяжется с вами для выезда на бесплатный замер (СПб / Москва)."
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
