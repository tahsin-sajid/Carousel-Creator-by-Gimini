import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Helper for Gemini AI Generation
async function generateCarouselContent(
  promptText: string, 
  slideCount: number = 6, 
  tone: string = 'authoritative',
  dimensions: string = '1080x1350',
  brandColors?: any
) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing on server.');
  }

  const ai = new GoogleGenAI({ apiKey });

  const colorsDesc = brandColors 
    ? `Custom user brand colors: Primary/Cyan: ${brandColors.cyan}, Secondary/Amber: ${brandColors.amber}, Background Dark: ${brandColors.obsidian}, Background Light: ${brandColors.ice}, Text/White: ${brandColors.white}. Use these exact hex codes in accentColor fields.`
    : `Default brand colors strictly: #00F5EF (Electric Cyan), #EFA545 (Amber Gold), #0B181A (Obsidian Dark), #E4EAED (Ice Slate), #FFFFFF (White).`;

  const ratioDesc = dimensions === '1200x1500' ? '1200x1500 tall portrait ratio' : '1080x1350 standard portrait ratio';

  const systemInstruction = `You are an elite LinkedIn viral ghostwriter and infographic information designer.
Your job is to take raw text, notes, or topics and convert them into a structured LinkedIn Infographic Carousel (${ratioDesc}).
${colorsDesc}

You must design slides that use DIAGRAMS, BOXES, PROCESS ARROWS, COMPARISONS, and VISUAL EXPLANATORY CAPTIONS.

Return ONLY a valid JSON object matching this schema:
{
  "projectTitle": "Short catchy topic name",
  "accompanyingPostText": "The viral LinkedIn caption text post to accompany the document upload. Use short punchy lines, white space, bullet points, and a strong hook.",
  "hashtags": ["#LinkedInGrowth", "#Infographics", "#B2B"],
  "slides": [
    {
      "id": "slide_1",
      "slideNumber": 1,
      "layout": "cover_hook",
      "title": "BOLD HOOK TITLE IN UPPERCASE",
      "subtitle": "Clear intriguing subtitle explaining the value",
      "categoryTag": "VISUAL FRAMEWORK",
      "boxes": [
        {
          "id": "b1",
          "title": "Core Promise",
          "description": "Why this carousel changes everything",
          "badge": "STEP 0",
          "icon": "Zap",
          "accentColor": "${brandColors?.cyan || '#00F5EF'}",
          "isHighlighted": true
        }
      ],
      "arrowDirection": "none",
      "captionExplanation": "Swipe to master the exact visual architecture used by top LinkedIn creators.",
      "themeMode": "dark_obsidian"
    }
  ]
}

Available slide layouts:
- "cover_hook": First slide hook cover. Bold title, category tag, highlight badge.
- "process_arrows": 3 to 4 sequential steps connected by arrows. Good for step-by-step guides or timelines.
- "comparison_boxes": 2 or 3 side-by-side or stacked boxes comparing "Old Way vs New Way" or "Myth vs Fact".
- "framework_pillars": 3 or 4 structural pillar boxes. Good for frameworks, core principles, or key ingredients.
- "stats_callout": Big bold numbers/percentages with callout boxes and visual breakdowns.
- "quote_highlight": Central high-impact statement box with glowing Cyan/Amber accents.
- "summary_cta": Final actionable checklist boxes + Repost/Save/Follow CTA.

Available Lucide icon names to choose from: Zap, Target, TrendingUp, CheckCircle2, XCircle, ArrowRight, ShieldCheck, Cpu, Layers, Sparkles, BarChart3, Users, Lightbulb, Compass, Award, Rocket, FileText, Lock, Unlock, Bookmark, Maximize2, MessageSquare.

Rules:
1. Generate exactly ${slideCount} slides.
2. Slide 1 MUST be "cover_hook".
3. The final slide MUST be "summary_cta".
4. The middle slides should mix "process_arrows", "comparison_boxes", "framework_pillars", and "stats_callout".
5. Keep box titles under 6 words. Keep box descriptions punchy (under 15 words).
6. Every slide MUST have a "captionExplanation" (1-2 sentences at the bottom explaining the core idea visually).`;

  const userPrompt = `Generate a ${slideCount}-slide LinkedIn infographic carousel (${dimensions}) with a "${tone}" professional presentation tone based on this content/topic:
${promptText}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: userPrompt,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      temperature: 0.7,
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error('No response returned from Gemini.');
  }

  return JSON.parse(text);
}

// API endpoint for generation
app.post('/api/generate', async (req, res) => {
  try {
    const { promptText, slideCount, tone, dimensions, brandColors } = req.body;
    if (!promptText) {
      return res.status(400).json({ error: 'promptText is required' });
    }

    const data = await generateCarouselContent(
      promptText, 
      slideCount || 6, 
      tone || 'authoritative',
      dimensions || '1080x1350',
      brandColors
    );
    return res.json(data);
  } catch (err: any) {
    console.error('AI Generation Error:', err);
    return res.status(500).json({ error: err.message || 'Failed to generate carousel content' });
  }
});

// Serve static build in production or Vite middleware in dev
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LinkedIn Infographic Studio Server listening on port ${PORT}`);
  });
}

startServer();
