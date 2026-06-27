import { GoogleGenAI } from '@google/genai';

export interface SlideBox {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon?: string;
  accentColor?: '#00F5EF' | '#EFA545' | '#FFFFFF' | '#0B181A';
  isHighlighted?: boolean;
}

export interface CarouselSlide {
  id: string;
  slideNumber: number;
  layout: 'cover_hook' | 'process_arrows' | 'comparison_boxes' | 'framework_pillars' | 'stats_callout' | 'quote_highlight' | 'summary_cta';
  title: string;
  subtitle?: string;
  categoryTag?: string;
  boxes: SlideBox[];
  arrowDirection?: 'horizontal' | 'vertical' | 'none';
  captionExplanation?: string;
  themeMode: 'dark_obsidian' | 'light_editorial';
}

export interface CarouselGenerationResult {
  projectTitle: string;
  accompanyingPostText: string;
  hashtags: string[];
  slides: CarouselSlide[];
}

export async function generateCarouselContent(
  promptText: string,
  slideCount: number = 6,
  tone: string = 'authoritative',
  customApiKey?: string
): Promise<CarouselGenerationResult> {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please add your Gemini API Key in the Settings panel or server secrets.');
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are an elite LinkedIn viral ghostwriter and infographic information designer.
Your job is to take raw text, notes, or topics and convert them into a structured LinkedIn Infographic Carousel (1080x1350 portrait ratio).
The user brand colors are strictly: #00F5EF (Electric Cyan), #EFA545 (Amber Gold), #0B181A (Obsidian Dark), #E4EAED (Ice Slate), #FFFFFF (White).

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
          "accentColor": "#00F5EF",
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

Available Lucide icon names to choose from: Zap, Target, TrendingUp, CheckCircle2, XCircle, ArrowRight, ShieldCheck, Cpu, Layers, Sparkles, BarChart3, Users, Lightbulb, Compass, Award, Rocket, FileText, Lock, Unlock.

Rules:
1. Generate exactly ${slideCount} slides.
2. Slide 1 MUST be "cover_hook".
3. The final slide MUST be "summary_cta".
4. The middle slides should mix "process_arrows", "comparison_boxes", "framework_pillars", and "stats_callout".
5. Keep box titles under 6 words. Keep box descriptions punchy (under 15 words).
6. Every slide MUST have a "captionExplanation" (1-2 sentences at the bottom explaining the core idea visually).`;

  const userPrompt = `Generate a ${slideCount}-slide LinkedIn infographic carousel with a "${tone}" tone based on this content/topic:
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
