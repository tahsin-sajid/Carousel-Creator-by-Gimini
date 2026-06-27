import React, { useState, useEffect } from 'react';
import { CarouselData, BrandColors, DEFAULT_BRAND_COLORS, CarouselSlide, SlideLayout, DimensionsOption, SlideBox } from '../types';
import { SAMPLE_CAROUSEL } from '../data/sampleData';
import { SlideRenderer } from './SlideRenderer';
import { ExportModal } from './ExportModal';
import { DynamicIcon } from './DynamicIcon';
import { 
  Sparkles, Download, Copy, Check, ChevronLeft, ChevronRight, 
  Palette, MessageSquare, Plus, Trash2, Sliders, RefreshCw, Eye, Wand2, Maximize2, ShieldAlert,
  MoveLeft, MoveRight, Layers, LayoutTemplate, Zap, Target, Lightbulb, BarChart3, Users, ShieldCheck, Rocket, Award
} from 'lucide-react';

// 1-Click Customer Choice Palette Presets
const PALETTE_PRESETS = [
  { name: "Electric Cyan", colors: { cyan: '#00F5EF', amber: '#EFA545', obsidian: '#0B181A', ice: '#E4EAED', white: '#FFFFFF' } },
  { name: "Emerald Fintech", colors: { cyan: '#10B981', amber: '#F59E0B', obsidian: '#064E3B', ice: '#ECFDF5', white: '#FFFFFF' } },
  { name: "Modern Purple", colors: { cyan: '#A855F7', amber: '#EC4899', obsidian: '#1E1B4B', ice: '#F3E8FF', white: '#FFFFFF' } },
  { name: "Corporate Blue", colors: { cyan: '#3B82F6', amber: '#10B981', obsidian: '#0F172A', ice: '#F1F5F9', white: '#FFFFFF' } },
  { name: "Sunset Cyber", colors: { cyan: '#F43F5E', amber: '#FB923C', obsidian: '#18181B', ice: '#FFF1F2', white: '#FFFFFF' } },
  { name: "Minimal Mono", colors: { cyan: '#CBD5E1', amber: '#94A3B8', obsidian: '#09090B', ice: '#FAFAFA', white: '#FFFFFF' } }
];

// Quick Canva Icon Selector Options
const POPULAR_ICONS = ['Zap', 'Target', 'TrendingUp', 'CheckCircle2', 'Lightbulb', 'BarChart3', 'Users', 'ShieldCheck', 'Sparkles', 'Rocket', 'Layers', 'Award'];

export const StudioWorkspace: React.FC = () => {
  const [data, setData] = useState<CarouselData>(SAMPLE_CAROUSEL);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [brandColors, setBrandColors] = useState<BrandColors>(DEFAULT_BRAND_COLORS);
  
  // App Outlook Theme (Studio UI theme)
  const [appTheme, setAppTheme] = useState<'slate_dark' | 'clean_light'>('slate_dark');

  // AI Generation State & Settings
  const [promptText, setPromptText] = useState('');
  const [slideCount, setSlideCount] = useState<number>(6); // 6 to 15 slides
  const [tone, setTone] = useState('executive_authoritative');
  const [dimensions, setDimensions] = useState<DimensionsOption>('1080x1350');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  // Studio UI Mode State
  const [studioViewMode, setStudioViewMode] = useState<'canva_editor' | 'post_copy'>('canva_editor');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  // Responsive scale for preview container
  const [previewScale, setPreviewScale] = useState(0.42);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const baseW = dimensions === '1200x1500' ? 1200 : 1080;
      if (w < 640) setPreviewScale(280 / baseW);
      else if (w < 1024) setPreviewScale(360 / baseW);
      else if (w < 1280) setPreviewScale(420 / baseW);
      else if (w < 1536) setPreviewScale(460 / baseW);
      else setPreviewScale(500 / baseW);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [dimensions]);

  const handleGenerateAI = async () => {
    if (!promptText.trim()) return;
    setIsGenerating(true);
    setGenError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          promptText, 
          slideCount, 
          tone,
          dimensions,
          brandColors
        })
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || 'Failed to generate content');
      }

      const generatedData: CarouselData = await res.json();
      setData(generatedData);
      setActiveSlideIndex(0);
      setStudioViewMode('canva_editor');
    } catch (err: any) {
      console.error('Generation Error:', err);
      setGenError(err.message || 'Error communicating with AI Studio server.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyPostCaption = () => {
    const fullText = `${data.accompanyingPostText}\n\n${data.hashtags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2500);
  };

  const currentSlide = data.slides[activeSlideIndex] || data.slides[0];

  const updateCurrentSlide = (updates: Partial<CarouselSlide>) => {
    const newSlides = [...data.slides];
    newSlides[activeSlideIndex] = { ...currentSlide, ...updates };
    setData({ ...data, slides: newSlides });
  };

  // Canva Slide Actions: Add, Duplicate, Delete, Reorder
  const addNewSlide = () => {
    if (data.slides.length >= 15) return;
    const newSlideNum = data.slides.length + 1;
    const newSlide: CarouselSlide = {
      id: `slide_${Date.now()}`,
      slideNumber: newSlideNum,
      layout: 'framework_pillars',
      title: "NEW STRATEGIC TAKEAWAY",
      subtitle: "Clearly articulate the actionable SaaS insight",
      categoryTag: "STRATEGIC FRAMEWORK",
      boxes: [
        { id: `box_${Date.now()}_1`, title: "Core Principle 1", description: "First foundational element driving customer success.", badge: "STEP 1", icon: "Target", accentColor: brandColors.cyan, isHighlighted: true },
        { id: `box_${Date.now()}_2`, title: "Core Principle 2", description: "Second operational mechanism for viral distribution.", badge: "STEP 2", icon: "Zap", accentColor: brandColors.amber, isHighlighted: false }
      ],
      captionExplanation: "High-growth startups consistently maintain these standards.",
      themeMode: 'dark_obsidian'
    };
    const newSlides = [
      ...data.slides.slice(0, activeSlideIndex + 1),
      newSlide,
      ...data.slides.slice(activeSlideIndex + 1)
    ].map((s, i) => ({ ...s, slideNumber: i + 1 }));
    setData({ ...data, slides: newSlides });
    setActiveSlideIndex(activeSlideIndex + 1);
  };

  const duplicateCurrentSlide = () => {
    if (data.slides.length >= 15) return;
    const clone: CarouselSlide = JSON.parse(JSON.stringify(currentSlide));
    clone.id = `slide_${Date.now()}`;
    const newSlides = [
      ...data.slides.slice(0, activeSlideIndex + 1),
      clone,
      ...data.slides.slice(activeSlideIndex + 1)
    ].map((s, i) => ({ ...s, slideNumber: i + 1 }));
    setData({ ...data, slides: newSlides });
    setActiveSlideIndex(activeSlideIndex + 1);
  };

  const deleteCurrentSlide = () => {
    if (data.slides.length <= 1) return;
    const newSlides = data.slides.filter((_, idx) => idx !== activeSlideIndex).map((s, i) => ({ ...s, slideNumber: i + 1 }));
    setData({ ...data, slides: newSlides });
    setActiveSlideIndex(Math.max(0, activeSlideIndex - 1));
  };

  const moveSlideOrder = (dir: -1 | 1) => {
    const targetIdx = activeSlideIndex + dir;
    if (targetIdx < 0 || targetIdx >= data.slides.length) return;
    const newSlides = [...data.slides];
    const tmp = newSlides[activeSlideIndex];
    newSlides[activeSlideIndex] = newSlides[targetIdx];
    newSlides[targetIdx] = tmp;
    const reordered = newSlides.map((s, i) => ({ ...s, slideNumber: i + 1 }));
    setData({ ...data, slides: reordered });
    setActiveSlideIndex(targetIdx);
  };

  const addBoxToSlide = () => {
    const newBox: SlideBox = {
      id: `box_${Date.now()}`,
      title: "New Executive Takeaway",
      description: "Brief visual caption explaining the actionable metric.",
      badge: `STEP ${currentSlide.boxes.length + 1}`,
      icon: "CheckCircle2",
      accentColor: brandColors.cyan,
      isHighlighted: true
    };
    updateCurrentSlide({ boxes: [...currentSlide.boxes, newBox] });
  };

  const removeBoxFromSlide = (boxId: string) => {
    updateCurrentSlide({ boxes: currentSlide.boxes.filter(b => b.id !== boxId) });
  };

  const handleColorChange = (key: keyof BrandColors, val: string) => {
    setBrandColors(prev => ({ ...prev, [key]: val }));
  };

  const isDarkTheme = appTheme === 'slate_dark';

  return (
    <div id="canva_studio_workspace" className={`min-h-screen transition-colors duration-200 flex flex-col font-sans ${
      isDarkTheme ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* TOP SaaS EXECUTIVE NAVIGATION BAR */}
      <header className={`border-b sticky top-0 z-40 px-6 py-3.5 flex items-center justify-between backdrop-blur-md ${
        isDarkTheme ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white/90 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00F5EF] to-[#EFA545] flex items-center justify-center text-[#0B181A] font-black shadow-md shadow-[#00F5EF]/20 text-lg font-mono">
            in
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-sans text-lg font-extrabold tracking-tight">
                LinkedIn Infographic Studio
              </h1>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#00F5EF]/10 text-[#00F5EF] border border-[#00F5EF]/30 font-mono font-bold">
                CANVA SaaS EDITION
              </span>
            </div>
            <p className={`text-xs ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'} hidden sm:block font-sans`}>
              Inter Typography • Clean SaaS Layouts • Full Visual Slide Control
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme switcher */}
          <button
            onClick={() => setAppTheme(prev => prev === 'slate_dark' ? 'clean_light' : 'slate_dark')}
            className={`p-2.5 rounded-xl border text-xs font-sans font-medium transition-all flex items-center gap-2 cursor-pointer ${
              isDarkTheme ? 'border-slate-700 hover:bg-slate-800 text-slate-300' : 'border-slate-300 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Palette className="w-4 h-4 text-[#00F5EF]" />
            <span className="hidden md:inline">{isDarkTheme ? 'Switch Clean Light UI' : 'Switch Slate Dark UI'}</span>
          </button>

          <button
            onClick={() => setIsExportModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#00F5EF] text-[#0B181A] font-sans font-bold text-sm tracking-wide hover:opacity-90 transition-all flex items-center gap-2 shadow-md shadow-[#00F5EF]/20 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">EXPORT CAROUSEL (PDF / PNG)</span>
            <span className="md:hidden">EXPORT</span>
          </button>
        </div>
      </header>

      {/* MAIN SaaS STUDIO WORKSPACE */}
      <div className="flex-1 max-w-[1800px] w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT SIDEBAR: AI GEMINI GENERATOR & BRAND HEX PALETTES (3 COLS) */}
        <div className="lg:col-span-3 space-y-6">
          <div className={`border rounded-3xl p-6 space-y-5 shadow-xl relative overflow-hidden transition-all ${
            isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-slate-200/50'
          }`}>
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#00F5EF]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className={`flex items-center justify-between border-b pb-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-100'}`}>
              <div className="flex items-center gap-2 font-sans font-bold text-sm text-[#00F5EF]">
                <Wand2 className="w-4 h-4" />
                <span>GEMINI AI GHOSTWRITER</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 font-mono font-bold">Inter SaaS</span>
            </div>

            <div className="space-y-2">
              <label className={`text-xs font-semibold uppercase tracking-wider block ${isDarkTheme ? 'text-slate-300' : 'text-slate-700'}`}>
                1. Topic / Raw Notes:
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="Paste blog post, rough bullet points, or topic ideas here. e.g., 5 customer acquisition secrets for early stage SaaS startups..."
                rows={3}
                className={`w-full rounded-2xl border p-3.5 text-xs transition-all outline-none resize-none font-sans ${
                  isDarkTheme 
                    ? 'bg-slate-950/80 border-slate-800 text-white placeholder-slate-600 focus:border-[#00F5EF]' 
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-[#00F5EF]'
                }`}
              />
            </div>

            {/* SPECS & OPTIONS */}
            <div className="space-y-3.5 pt-1 border-t border-slate-800/30">
              <label className={`text-[11px] font-mono font-bold uppercase tracking-wider block ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
                2. Carousel Architecture
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono opacity-70">RATIO</span>
                  <select 
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value as DimensionsOption)}
                    className={`w-full rounded-xl border p-2 text-xs font-mono outline-none cursor-pointer ${
                      isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                    }`}
                  >
                    <option value="1080x1350">1080x1350</option>
                    <option value="1200x1500">1200x1500</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono opacity-70">SLIDES</span>
                  <select 
                    value={slideCount}
                    onChange={(e) => setSlideCount(Number(e.target.value))}
                    className={`w-full rounded-xl border p-2 text-xs font-mono outline-none cursor-pointer ${
                      isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                    }`}
                  >
                    <option value={6}>6 Slides</option>
                    <option value={8}>8 Slides</option>
                    <option value={10}>10 Slides</option>
                    <option value={12}>12 Slides</option>
                    <option value={14}>14 Slides</option>
                    <option value={15}>15 Slides</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono opacity-70">TONE</span>
                <select 
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className={`w-full rounded-xl border p-2 text-xs font-sans outline-none cursor-pointer ${
                    isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                  }`}
                >
                  <option value="executive_authoritative">SaaS Thought Leader</option>
                  <option value="actionable_tactical">Tactical Step-by-Step</option>
                  <option value="contrarian_mythbuster">Industry Mythbuster</option>
                  <option value="storytelling_vulnerability">Founder Storytelling</option>
                </select>
              </div>
            </div>

            {genError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs leading-normal flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{genError}</span>
              </div>
            )}

            <button
              onClick={handleGenerateAI}
              disabled={isGenerating || !promptText.trim()}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#00F5EF] to-[#EFA545] text-[#0B181A] font-sans font-extrabold tracking-wide text-xs flex items-center justify-center gap-2 shadow-xl shadow-[#00F5EF]/15 hover:opacity-95 disabled:opacity-40 transition-all cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  DESIGNING {slideCount} SLIDES...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  GENERATE AI CAROUSEL
                </>
              )}
            </button>
          </div>

          {/* BRAND COLOR PALETTE CUSTOMIZER (HEX CODES + PRESETS) */}
          <div className={`border rounded-3xl p-6 space-y-4 shadow-lg ${
            isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between border-b pb-3 border-slate-800/20">
              <div className="flex items-center gap-2 font-sans font-bold text-sm text-[#EFA545]">
                <Palette className="w-4 h-4" />
                <span>BRAND COLOR PALETTE</span>
              </div>
              <button 
                onClick={() => setBrandColors(DEFAULT_BRAND_COLORS)}
                className="text-[11px] font-mono text-slate-400 hover:text-[#00F5EF] underline cursor-pointer"
              >
                Reset Default
              </button>
            </div>
            
            <p className="text-xs opacity-80 leading-normal">
              Customer Choice Option: Type any Hex code or click a preset to rebrand all slides instantly:
            </p>

            {/* HEX CODE INPUTS */}
            <div className="space-y-2.5">
              {[
                { label: 'Primary Accent (Cyan)', key: 'cyan' as keyof BrandColors },
                { label: 'Secondary Accent (Amber)', key: 'amber' as keyof BrandColors },
                { label: 'Dark Canvas (Obsidian)', key: 'obsidian' as keyof BrandColors },
                { label: 'Light Canvas (Ice)', key: 'ice' as keyof BrandColors },
                { label: 'Text Color (White)', key: 'white' as keyof BrandColors },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium truncate flex-1">{item.label}</span>
                  <div className="flex items-center gap-1.5">
                    <input 
                      type="color" 
                      value={brandColors[item.key]} 
                      onChange={(e) => handleColorChange(item.key, e.target.value)}
                      className="w-6 h-6 rounded border border-slate-700 cursor-pointer bg-transparent"
                    />
                    <input 
                      type="text" 
                      value={brandColors[item.key]} 
                      onChange={(e) => handleColorChange(item.key, e.target.value)}
                      className={`w-18 rounded-lg border px-1.5 py-1 text-[11px] font-mono font-bold uppercase text-center outline-none ${
                        isDarkTheme ? 'bg-slate-950 border-slate-800 text-white focus:border-[#00F5EF]' : 'bg-slate-100 border-slate-300 text-slate-900 focus:border-[#00F5EF]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* 1-CLICK PRESETS */}
            <div className="pt-3 border-t border-slate-800/30">
              <span className="text-[10px] font-mono font-bold opacity-70 uppercase tracking-wider block mb-2">1-CLICK PALETTE PRESETS</span>
              <div className="grid grid-cols-2 gap-2">
                {PALETTE_PRESETS.map(p => (
                  <button
                    key={p.name}
                    onClick={() => setBrandColors(p.colors)}
                    className={`p-2 rounded-xl border text-[11px] font-sans flex items-center justify-between transition-all cursor-pointer ${
                      isDarkTheme ? 'border-slate-800 hover:border-[#00F5EF] bg-slate-950/60' : 'border-slate-200 hover:border-[#00F5EF] bg-slate-50'
                    }`}
                  >
                    <span className="font-medium">{p.name}</span>
                    <div className="flex gap-1">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.colors.cyan }} />
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.colors.amber }} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT AREA: CANVA CAROUSEL STUDIO (9 COLS) */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* STUDIO MODE SWITCHER */}
          <div className={`flex items-center justify-between border-b pb-4 flex-wrap gap-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className={`flex items-center gap-2 p-1.5 rounded-2xl border ${
              isDarkTheme ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-200/60 border-slate-300'
            }`}>
              <button
                onClick={() => setStudioViewMode('canva_editor')}
                className={`px-4 py-2 rounded-xl font-sans text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  studioViewMode === 'canva_editor' 
                    ? 'bg-[#00F5EF] text-[#0B181A] shadow-md' 
                    : `${isDarkTheme ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'}`
                }`}
              >
                <Sliders className="w-4 h-4" />
                CANVA VISUAL STUDIO ({data.slides.length} SLIDES)
              </button>

              <button
                onClick={() => setStudioViewMode('post_copy')}
                className={`px-4 py-2 rounded-xl font-sans text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  studioViewMode === 'post_copy' 
                    ? 'bg-[#EFA545] text-[#0B181A] shadow-md' 
                    : `${isDarkTheme ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'}`
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                VIRAL LINKEDIN POST COPY
              </button>
            </div>

            <div className="text-xs font-mono opacity-80 flex items-center gap-2">
              <span>Canvas Specs:</span>
              <strong className="text-[#00F5EF] border border-[#00F5EF]/30 px-2 py-1 rounded bg-[#00F5EF]/10">{dimensions} • Inter SaaS</strong>
            </div>
          </div>

          {/* VIEW 1: CANVA VISUAL STUDIO (LIVE PREVIEW STAGE + CANVA INSPECTOR SIDEBAR) */}
          {studioViewMode === 'canva_editor' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              
              {/* CENTER STAGE & FILMSTRIP (7 COLS OF 12) */}
              <div className="xl:col-span-7 space-y-4">
                
                {/* STAGE CONTAINER */}
                <div className={`border rounded-3xl p-6 lg:p-8 flex flex-col items-center justify-center min-h-[640px] relative overflow-hidden shadow-2xl transition-all ${
                  isDarkTheme ? 'bg-slate-950/90 border-slate-800' : 'bg-slate-200/50 border-slate-300'
                }`}>
                  
                  {/* TOP STAGE INFO */}
                  <div className="absolute top-4 left-6 z-20 flex items-center gap-3 font-mono text-xs opacity-75">
                    <span className="px-2.5 py-1 rounded bg-[#00F5EF]/10 text-[#00F5EF] border border-[#00F5EF]/20 font-bold">
                      Slide #{activeSlideIndex + 1}
                    </span>
                    <span>{currentSlide.layout.toUpperCase()}</span>
                  </div>

                  {/* SLIDE CANVAS WRAPPER */}
                  <div 
                    style={{ 
                      width: `${(dimensions === '1200x1500' ? 1200 : 1080) * previewScale}px`, 
                      height: `${(dimensions === '1200x1500' ? 1500 : 1350) * previewScale}px`
                    }} 
                    className="relative transition-all duration-300 shadow-2xl rounded-lg overflow-hidden my-4"
                  >
                    <div className="absolute top-0 left-0">
                      <SlideRenderer 
                        slide={currentSlide} 
                        totalSlides={data.slides.length} 
                        brandColors={brandColors} 
                        scale={previewScale}
                        dimensions={dimensions} 
                      />
                    </div>
                  </div>

                  {/* OVERLAY ARROWS */}
                  <button
                    onClick={() => setActiveSlideIndex(prev => Math.max(0, prev - 1))}
                    disabled={activeSlideIndex === 0}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-slate-900/80 hover:bg-[#00F5EF] text-white hover:text-[#0B181A] disabled:opacity-20 disabled:pointer-events-none transition-all border border-slate-700 backdrop-blur shadow-xl z-20 cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    onClick={() => setActiveSlideIndex(prev => Math.min(data.slides.length - 1, prev + 1))}
                    disabled={activeSlideIndex === data.slides.length - 1}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-slate-900/80 hover:bg-[#00F5EF] text-white hover:text-[#0B181A] disabled:opacity-20 disabled:pointer-events-none transition-all border border-slate-700 backdrop-blur shadow-xl z-20 cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  <div className="absolute bottom-4 font-sans text-xs opacity-50">
                    Live Canva Stage • Inter Industry Standard
                  </div>
                </div>

                {/* CANVA SLIDE FILMSTRIP MANAGEMENT TOOLBAR */}
                <div className={`border rounded-2xl p-4 space-y-3 shadow-lg ${
                  isDarkTheme ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-mono">
                    <span className="font-bold opacity-70">CANVA SLIDE FILMSTRIP ({data.slides.length}/15)</span>
                    
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={addNewSlide}
                        disabled={data.slides.length >= 15}
                        className="px-3 py-1.5 rounded-lg bg-[#00F5EF] text-[#0B181A] font-extrabold flex items-center gap-1 hover:opacity-90 disabled:opacity-40 transition-all cursor-pointer shadow-sm text-[11px]"
                      >
                        <Plus className="w-3.5 h-3.5" /> ADD SLIDE
                      </button>

                      <button
                        onClick={duplicateCurrentSlide}
                        disabled={data.slides.length >= 15}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-white border border-slate-700 font-bold flex items-center gap-1 hover:bg-slate-700 disabled:opacity-40 transition-all cursor-pointer text-[11px]"
                      >
                        <Copy className="w-3.5 h-3.5 text-[#EFA545]" /> DUPLICATE
                      </button>

                      <button
                        onClick={deleteCurrentSlide}
                        disabled={data.slides.length <= 1}
                        className="px-2 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 disabled:opacity-30 transition-all cursor-pointer text-[11px]"
                        title="Delete active slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="h-4 w-px bg-slate-700 mx-0.5" />

                      <button
                        onClick={() => moveSlideOrder(-1)}
                        disabled={activeSlideIndex === 0}
                        className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white disabled:opacity-20 cursor-pointer"
                        title="Move slide left"
                      >
                        <MoveLeft className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => moveSlideOrder(1)}
                        disabled={activeSlideIndex === data.slides.length - 1}
                        className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white disabled:opacity-20 cursor-pointer"
                        title="Move slide right"
                      >
                        <MoveRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* THUMBNAIL TRACKER */}
                  <div className="flex items-center justify-start gap-2.5 overflow-x-auto pt-1 pb-2 px-1 scrollbar-thin">
                    {data.slides.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all flex-shrink-0 cursor-pointer ${
                          activeSlideIndex === idx 
                            ? 'bg-[#00F5EF]/20 border-2 border-[#00F5EF] scale-105 shadow-md' 
                            : `${isDarkTheme ? 'bg-slate-950/60 border border-slate-800 opacity-60 hover:opacity-100' : 'bg-slate-100 border border-slate-300 opacity-70 hover:opacity-100'}`
                        }`}
                      >
                        <div 
                          className="w-10 h-13 rounded overflow-hidden relative pointer-events-none shadow"
                          style={{ backgroundColor: s.themeMode === 'light_editorial' ? brandColors.ice : brandColors.obsidian }}
                        >
                          <div className="absolute inset-0 scale-[0.037] origin-top-left">
                            <SlideRenderer slide={s} totalSlides={data.slides.length} brandColors={brandColors} scale={1} dimensions={dimensions} />
                          </div>
                        </div>
                        <span className="font-mono text-[10px] font-bold">#{s.slideNumber}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* CANVA COMPLETE SLIDE INSPECTOR SIDEBAR (5 COLS OF 12) */}
              <div className="xl:col-span-5 space-y-5">
                <div className={`border rounded-3xl p-6 space-y-6 shadow-xl sticky top-20 max-h-[820px] overflow-y-auto scrollbar-thin ${
                  isDarkTheme ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                  <div className={`flex items-center justify-between border-b pb-3.5 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded bg-[#00F5EF] text-[#0B181A] font-mono font-black text-xs">
                        SLIDE #{currentSlide.slideNumber}
                      </span>
                      <h3 className="text-base font-bold font-sans">CANVA SLIDE INSPECTOR</h3>
                    </div>

                    <button
                      onClick={() => updateCurrentSlide({ themeMode: currentSlide.themeMode === 'dark_obsidian' ? 'light_editorial' : 'dark_obsidian' })}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors flex items-center gap-1 cursor-pointer ${
                        isDarkTheme ? 'border-slate-700 hover:border-[#00F5EF] text-slate-300' : 'border-slate-300 hover:border-[#00F5EF] text-slate-700'
                      }`}
                    >
                      <Palette className="w-3 h-3 text-[#00F5EF]" />
                      {currentSlide.themeMode === 'dark_obsidian' ? 'Switch Light' : 'Switch Dark'}
                    </button>
                  </div>

                  {/* HEADINGS */}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono font-bold opacity-70">SLIDE HOOK TITLE</label>
                      <input
                        type="text"
                        value={currentSlide.title}
                        onChange={(e) => updateCurrentSlide({ title: e.target.value })}
                        className={`w-full rounded-xl border p-3 text-xs uppercase font-extrabold outline-none focus:border-[#00F5EF] font-sans ${
                          isDarkTheme ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label className="text-[11px] font-mono font-bold opacity-70">SUBTITLE</label>
                        <input
                          type="text"
                          value={currentSlide.subtitle || ''}
                          onChange={(e) => updateCurrentSlide({ subtitle: e.target.value })}
                          placeholder="Optional subtitle"
                          className={`w-full rounded-xl border p-2.5 text-xs outline-none focus:border-[#00F5EF] font-sans ${
                            isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                          }`}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono font-bold opacity-70">CATEGORY TAG</label>
                        <input
                          type="text"
                          value={currentSlide.categoryTag || ''}
                          onChange={(e) => updateCurrentSlide({ categoryTag: e.target.value })}
                          className={`w-full rounded-xl border p-2.5 text-xs font-mono uppercase outline-none focus:border-[#00F5EF] text-[#00F5EF] ${
                            isDarkTheme ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-300'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* LAYOUT STRUCTURE */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/30">
                    <label className="text-[11px] font-mono font-bold opacity-70 block">DIAGRAM LAYOUT STRUCTURE</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        { id: 'cover_hook', label: 'Hook Cover' },
                        { id: 'process_arrows', label: 'Process Steps' },
                        { id: 'comparison_boxes', label: 'Comparisons' },
                        { id: 'framework_pillars', label: 'Pillar Grid' },
                        { id: 'stats_callout', label: 'Stats ROI' },
                        { id: 'summary_cta', label: 'Summary CTA' },
                      ].map((l) => (
                        <button
                          key={l.id}
                          onClick={() => updateCurrentSlide({ layout: l.id as SlideLayout })}
                          className={`p-2 rounded-xl border font-mono text-[11px] text-center transition-all cursor-pointer truncate ${
                            currentSlide.layout === l.id 
                              ? 'bg-[#00F5EF] text-[#0B181A] font-extrabold border-[#00F5EF] shadow-md' 
                              : `${isDarkTheme ? 'border-slate-800 hover:border-slate-700 text-slate-400 bg-slate-950/40' : 'border-slate-300 hover:border-slate-400 text-slate-700 bg-slate-50'}`
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ELEMENTS & BOXES EDITOR */}
                  <div className="space-y-3 pt-2 border-t border-slate-800/30">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono font-bold text-[#EFA545] block">
                        VISUAL BOX ELEMENTS ({currentSlide.boxes.length})
                      </label>
                      <button
                        onClick={addBoxToSlide}
                        className="px-3 py-1 rounded-lg bg-[#00F5EF]/15 border border-[#00F5EF]/40 text-[#00F5EF] text-[11px] font-mono font-bold flex items-center gap-1 hover:bg-[#00F5EF] hover:text-[#0B181A] transition-all cursor-pointer"
                      >
                        <Plus className="w-3 h-3" /> ADD BOX
                      </button>
                    </div>

                    <div className="space-y-3">
                      {currentSlide.boxes.map((b, bIdx) => (
                        <div key={b.id} className={`p-4 rounded-2xl border space-y-3 relative transition-all ${
                          isDarkTheme ? 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700' : 'bg-slate-50 border-slate-300'
                        }`}>
                          <button
                            onClick={() => removeBoxFromSlide(b.id)}
                            className="absolute top-3.5 right-3.5 p-1 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                            title="Delete element"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="grid grid-cols-12 gap-2 pr-6">
                            <div className="col-span-8">
                              <label className="text-[9px] font-mono opacity-60 block mb-0.5">ELEMENT TITLE</label>
                              <input
                                type="text"
                                value={b.title}
                                onChange={(e) => {
                                  const newBoxes = [...currentSlide.boxes];
                                  newBoxes[bIdx] = { ...b, title: e.target.value };
                                  updateCurrentSlide({ boxes: newBoxes });
                                }}
                                className={`w-full rounded-lg border p-1.5 text-xs font-bold uppercase outline-none font-sans ${
                                  isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                                }`}
                              />
                            </div>

                            <div className="col-span-4">
                              <label className="text-[9px] font-mono opacity-60 block mb-0.5">BADGE / STEP</label>
                              <input
                                type="text"
                                value={b.badge || ''}
                                onChange={(e) => {
                                  const newBoxes = [...currentSlide.boxes];
                                  newBoxes[bIdx] = { ...b, badge: e.target.value };
                                  updateCurrentSlide({ boxes: newBoxes });
                                }}
                                placeholder="STEP 1"
                                className={`w-full rounded-lg border p-1.5 text-xs font-mono uppercase text-center outline-none ${
                                  isDarkTheme ? 'bg-slate-900 border-slate-700 text-[#00F5EF]' : 'bg-white border-slate-300 text-slate-900'
                                }`}
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[9px] font-mono opacity-60 block mb-0.5">DESCRIPTION</label>
                            <input
                              type="text"
                              value={b.description}
                              onChange={(e) => {
                                const newBoxes = [...currentSlide.boxes];
                                newBoxes[bIdx] = { ...b, description: e.target.value };
                                updateCurrentSlide({ boxes: newBoxes });
                              }}
                              className={`w-full rounded-lg border p-1.5 text-xs outline-none font-sans ${
                                isDarkTheme ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-300 text-slate-800'
                              }`}
                            />
                          </div>

                          {/* ICON & COLOR PICKER */}
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/40">
                            <div className="flex items-center gap-1.5 flex-1 overflow-hidden">
                              <span className="text-[10px] font-mono opacity-70">ICON:</span>
                              <input
                                type="text"
                                value={b.icon || 'Zap'}
                                onChange={(e) => {
                                  const newBoxes = [...currentSlide.boxes];
                                  newBoxes[bIdx] = { ...b, icon: e.target.value };
                                  updateCurrentSlide({ boxes: newBoxes });
                                }}
                                className={`w-24 rounded border px-1.5 py-0.5 text-xs font-mono outline-none ${
                                  isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                                }`}
                                placeholder="e.g. Target"
                              />
                              {/* Quick Icon Chips */}
                              <div className="flex gap-1 overflow-x-auto scrollbar-none py-0.5">
                                {['Zap', 'Target', 'Rocket', 'Award', 'Users', 'Lightbulb'].map(ic => (
                                  <button
                                    key={ic}
                                    onClick={() => {
                                      const newBoxes = [...currentSlide.boxes];
                                      newBoxes[bIdx] = { ...b, icon: ic };
                                      updateCurrentSlide({ boxes: newBoxes });
                                    }}
                                    className="p-1 rounded bg-slate-800/80 hover:bg-[#00F5EF] hover:text-[#0B181A] text-slate-300 cursor-pointer transition-colors"
                                    title={ic}
                                  >
                                    <DynamicIcon name={ic} className="w-3 h-3" />
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 flex-shrink-0">
                              <span className="text-[10px] font-mono opacity-70">HEX:</span>
                              <input
                                type="color"
                                value={b.accentColor || brandColors.cyan}
                                onChange={(e) => {
                                  const newBoxes = [...currentSlide.boxes];
                                  newBoxes[bIdx] = { ...b, accentColor: e.target.value };
                                  updateCurrentSlide({ boxes: newBoxes });
                                }}
                                className="w-5 h-5 rounded border border-slate-600 bg-transparent cursor-pointer"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* BOTTOM TAKEAWAY */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-800/30">
                    <label className="text-[11px] font-mono font-bold opacity-70">BOTTOM VISUAL TAKEAWAY CAPTION</label>
                    <input
                      type="text"
                      value={currentSlide.captionExplanation || ''}
                      onChange={(e) => updateCurrentSlide({ captionExplanation: e.target.value })}
                      placeholder="e.g. Swipe to master the exact SaaS architecture..."
                      className={`w-full rounded-xl border p-3 text-xs outline-none focus:border-[#00F5EF] font-sans ${
                        isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* VIEW 2: LINKEDIN VIRAL CAPTION COPY */}
          {studioViewMode === 'post_copy' && (
            <div className={`border rounded-3xl p-8 space-y-6 shadow-xl animate-in fade-in ${
              isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between border-b pb-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
                <div>
                  <h3 className="text-xl font-bold font-sans text-[#EFA545]">VIRAL LINKEDIN POST COPY</h3>
                  <p className="text-xs opacity-70 font-sans">Formatted with executive white space, hook, and scannable bullet points</p>
                </div>
                <button
                  onClick={copyPostCaption}
                  className="px-5 py-3 rounded-xl bg-[#EFA545] text-[#0B181A] font-sans font-extrabold text-xs flex items-center gap-2 hover:opacity-90 transition-all cursor-pointer shadow-lg"
                >
                  {copiedCaption ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedCaption ? 'COPIED TO CLIPBOARD' : 'COPY FULL CAPTION'}
                </button>
              </div>

              <div className={`rounded-2xl p-6 font-sans text-base leading-relaxed whitespace-pre-line border ${
                isDarkTheme ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {data.accompanyingPostText}
                <div className="mt-6 pt-4 border-t border-slate-800/40 text-sm text-[#00F5EF] font-mono font-bold flex flex-wrap gap-2">
                  {data.hashtags.map(h => <span key={h}>{h}</span>)}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#00F5EF]/10 border border-[#00F5EF]/30 text-xs leading-normal flex items-center gap-3 font-mono">
                <Sparkles className="w-5 h-5 text-[#00F5EF] flex-shrink-0" />
                <span>SaaS Distribution Secret: Upload the unified PDF document on LinkedIn and paste this exact caption above it for maximum feed distribution.</span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* EXPORT MODAL WITH PDF COMPRESSION & CUSTOM SIZES */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        slides={data.slides}
        brandColors={brandColors}
        projectTitle={data.projectTitle}
        dimensions={dimensions}
      />
    </div>
  );
};
