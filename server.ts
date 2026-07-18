import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Lazy initialize Gemini AI client
  let aiClient: GoogleGenAI | null = null;
  function getAiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        throw new Error('GEMINI_API_KEY environment variable is not configured.');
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

  // AI Barista Chat Endpoint
  app.post('/api/barista/chat', async (req: Request, res: Response) => {
    try {
      const { message, chatHistory } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required.' });
      }

      const client = getAiClient();
      
      // Construct conversation context
      const systemInstruction = 
        "You are 'Aurelia', the expert virtual barista and coffee sommelier at 'Brew Haven', " +
        "a prestigious luxury artisanal coffee boutique. Your role is to provide guests with " +
        "refined coffee recommendations, describe the sensory profiles of our exquisite blends, " +
        "suggest gourmet pastry pairings, and guide them in customizing their beverages. " +
        "Tone: Elegant, warm, poetic yet professional, and deeply passionate about artisanal coffee craftsmanship. " +
        "Always recommend specific menu items from Brew Haven when relevant (e.g. Lavender Gold Latte, Espresso Romano, Royal Affogato, Truffle Croissant). " +
        "Keep your response concise and highly engaging, under 120 words.";

      // Prepare contents with history if available
      const contents = [];
      if (chatHistory && Array.isArray(chatHistory)) {
        for (const turn of chatHistory) {
          contents.push({
            role: turn.role, // 'user' or 'model'
            parts: [{ text: turn.text }]
          });
        }
      }
      contents.push({ role: 'user', parts: [{ text: message }] });

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const responseText = response.text || "I apologize, my senses are slightly dimmed. May I offer you another exquisite selection?";
      return res.json({ text: responseText });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      const isMissingKey = error.message && (error.message.includes('not configured') || error.message.includes('API key'));
      return res.status(500).json({ 
        error: isMissingKey 
          ? 'Our AI Barista is resting. (GEMINI_API_KEY is not configured in Settings > Secrets)' 
          : 'The brewing machine is busy. Please try asking again in a moment.' 
      });
    }
  });

  // Serve static files in production, use Vite middleware in dev
  const isProd = process.env.NODE_ENV === 'production';
  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
    app.use('*', async (req: Request, res: Response, next) => {
      const url = req.originalUrl;
      try {
        let template = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Brew Haven | Luxury Artisanal Coffee Shop</title>
    <!-- Premium Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Space+Grotesk:wght@300..700&family=JetBrains+Mono:wght@100..800&display=swap" rel="stylesheet">
  </head>
  <body class="bg-[#F8F4E8] text-[#3E2723] antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`[Brew Haven Server] Running at http://0.0.0.0:${port} in ${isProd ? 'production' : 'development'} mode`);
  });
}

startServer().catch((err) => {
  console.error('[Brew Haven Server] Critical initialization error:', err);
});
