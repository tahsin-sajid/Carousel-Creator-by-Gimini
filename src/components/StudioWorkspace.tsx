import React, { useState, useEffect } from 'react';
import { CarouselData, BrandColors, DEFAULT_BRAND_COLORS, CarouselSlide, SlideLayout, DimensionsOption } from '../types';
import { SAMPLE_CAROUSEL } from '../data/sampleData';
import { SlideRenderer } from './SlideRenderer';
import { ExportModal } from './ExportModal';
import { DynamicIcon } from './DynamicIcon';
import { 
  Sparkles, Download, Copy, Check, ChevronLeft, ChevronRight, 
  Palette, MessageSquare, Plus, Trash2, Sliders, RefreshCw, Eye, Wand2, Maximize2, ShieldAlert
} from 'lucide-react';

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

  // Studio UI Navigation State
  const [activeTab, setActiveTab] = useState<'preview' | 'post_copy' | 'editor' | 'brand_palette'>('preview');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  // Responsive scale for preview container
  const [previewScale, setPreviewScale] = useState(0.42);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const baseW = dimensions === '1200x1500' ? 1200 : 1080;
      if (w < 640) setPreviewScale(300 / baseW);
      else if (w < 1024) setPreviewScale(380 / baseW);
      else if (w < 1280) setPreviewScale(460 / baseW);
      else setPreviewScale(520 / baseW);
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
      setActiveTab('preview');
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

  const addBoxToSlide = () => {
    const newBox = {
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
    <div className={`min-h-screen transition-colors duration-200 flex flex-col font-sans ${
      isDarkTheme ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* TOP EXECUTIVE NAVIGATION BAR */}
      <header className={`border-b sticky top-0 z-40 px-6 py-4 flex items-center justify-between backdrop-blur-md ${
        isDarkTheme ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white/90 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00F5EF] to-[#EFA545] flex items-center justify-center text-[#0B181A] font-black shadow-md shadow-[#00F5EF]/20 text-lg">
            in
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-mono text-lg font-extrabold tracking-tight">
                LINKEDIN INFOGRAPHIC STUDIO
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#00F5EF]/10 text-[#00F5EF] border border-[#00F5EF]/30 font-mono font-bold">
                PRO v2.5
              </span>
            </div>
            <p className={`text-xs ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'} hidden sm:block`}>
              Executive Carousel Architect & Visual Diagram Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Theme switcher */}
          <button
            onClick={() => setAppTheme(prev => prev === 'slate_dark' ? 'clean_light' : 'slate_dark')}
            className={`p-2.5 rounded-xl border text-xs font-mono transition-all flex items-center gap-2 ${
              isDarkTheme ? 'border-slate-700 hover:bg-slate-800 text-slate-300' : 'border-slate-300 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Palette className="w-4 h-4 text-[#00F5EF]" />
            <span className="hidden md:inline">{isDarkTheme ? 'Light Studio Mode' : 'Dark Studio Mode'}</span>
          </button>

          <button
            onClick={() => setIsExportModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#00F5EF] text-[#0B181A] font-mono font-bold text-sm tracking-wide hover:opacity-90 transition-all flex items-center gap-2 shadow-md shadow-[#00F5EF]/20 transform hover:-translate-y-0.5"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">EXPORT CAROUSEL</span>
            <span className="md:hidden">EXPORT</span>
          </button>
        </div>
      </header>

      {/* MAIN STUDIO WORKSPACE */}
      <div className="flex-1 max-w-[1700px] w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: AI GEMINI GHOSTWRITER & SPECS (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          <div className={`border rounded-3xl p-6 space-y-5 shadow-xl relative overflow-hidden transition-all ${
            isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-slate-200/50'
          }`}>
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#00F5EF]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className={`flex items-center justify-between border-b pb-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-100'}`}>
              <div className="flex items-center gap-2 font-mono font-bold text-[#00F5EF]">
                <Wand2 className="w-5 h-5" />
                <span>GEMINI INFOGRAPHIC ENGINE</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 font-mono font-bold">Powered by Gemini</span>
            </div>

            <div className="space-y-2">
              <label className={`text-sm font-semibold block ${isDarkTheme ? 'text-slate-200' : 'text-slate-800'}`}>
                1. Topic / Draft Notes / Details:
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="Paste your raw notes, blog post, or topic details here. e.g., 7 SaaS executive frameworks for accelerating enterprise sales deals..."
                rows={4}
                className={`w-full rounded-2xl border p-4 text-sm transition-all outline-none resize-none font-sans ${
                  isDarkTheme 
                    ? 'bg-slate-950/80 border-slate-800 text-white placeholder-slate-600 focus:border-[#00F5EF]' 
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-[#00F5EF]'
                }`}
              />
            </div>

            {/* SPECS & OPTIONS */}
            <div className="space-y-4 pt-1">
              <label className={`text-xs font-mono font-bold uppercase tracking-wider block ${isDarkTheme ? 'text-slate-400' : 'text-slate-500'}`}>
                2. Carousel Architecture & Dimensions
              </label>

              <div className="grid grid-cols-2 gap-3">
                {/* SIZE SELECTOR */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono block opacity-70">CANVAS RATIO</span>
                  <select 
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value as DimensionsOption)}
                    className={`w-full rounded-xl border p-2.5 text-xs font-mono outline-none cursor-pointer ${
                      isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                    }`}
                  >
                    <option value="1080x1350">1080 x 1350 (Standard)</option>
                    <option value="1200x1500">1200 x 1500 (Tall Pro)</option>
                  </select>
                </div>

                {/* SLIDES COUNT SELECTOR (6 to 15 SLIDES) */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono block opacity-70">SLIDES COUNT</span>
                  <select 
                    value={slideCount}
                    onChange={(e) => setSlideCount(Number(e.target.value))}
                    className={`w-full rounded-xl border p-2.5 text-xs font-mono outline-none cursor-pointer ${
                      isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                    }`}
                  >
                    <option value={6}>6 Slides (Standard)</option>
                    <option value={8}>8 Slides (Detailed)</option>
                    <option value={10}>10 Slides (Deep Dive)</option>
                    <option value={12}>12 Slides (Masterclass)</option>
                    <option value={14}>14 Slides (Mega Guide)</option>
                    <option value={15}>15 Slides (Maximum)</option>
                  </select>
                </div>
              </div>

              {/* TONE SELECTOR */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono block opacity-70">CONTENT TYPOGRAPHY & TONE</span>
                <select 
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className={`w-full rounded-xl border p-2.5 text-xs font-mono outline-none cursor-pointer ${
                    isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                  }`}
                >
                  <option value="executive_authoritative">Executive Professional / Thought Leader</option>
                  <option value="actionable_tactical">Step-by-Step Tactical / Frameworks</option>
                  <option value="contrarian_mythbuster">Contrarian / Industry Mythbuster</option>
                  <option value="storytelling_vulnerability">Founder Storytelling / Lessons Learned</option>
                </select>
              </div>
            </div>

            {genError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs leading-normal flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{genError}</span>
              </div>
            )}

            <button
              onClick={handleGenerateAI}
              disabled={isGenerating || !promptText.trim()}
              className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-[#00F5EF] to-[#EFA545] text-[#0B181A] font-mono font-black tracking-wide text-sm flex items-center justify-center gap-2 shadow-xl shadow-[#00F5EF]/15 hover:opacity-95 disabled:opacity-40 transition-all cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  ANALYZING & DESIGNING ({slideCount} SLIDES)...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  GENERATE PROFESSIONAL CAROUSEL
                </>
              )}
            </button>
          </div>

          {/* BRAND COLOR PALETTE HEX EDITOR */}
          <div className={`border rounded-3xl p-6 space-y-4 shadow-lg ${
            isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between border-b pb-3 border-slate-800/20">
              <div className="flex items-center gap-2 font-mono font-bold text-sm text-[#EFA545]">
                <Palette className="w-4 h-4" />
                <span>BRAND HEX COLORS</span>
              </div>
              <button 
                onClick={() => setBrandColors(DEFAULT_BRAND_COLORS)}
                className="text-[11px] font-mono text-slate-400 hover:text-[#00F5EF] underline cursor-pointer"
              >
                Reset Default
              </button>
            </div>
            
            <p className="text-xs opacity-80 leading-normal">
              Customize slides in your own brand colors by inputting exact Hex codes:
            </p>

            <div className="space-y-3">
              {[
                { label: 'Primary Accent (Cyan)', key: 'cyan' as keyof BrandColors },
                { label: 'Secondary Accent (Amber)', key: 'amber' as keyof BrandColors },
                { label: 'Dark Canvas (Obsidian)', key: 'obsidian' as keyof BrandColors },
                { label: 'Light Canvas (Ice)', key: 'ice' as keyof BrandColors },
                { label: 'Text Highlight (White)', key: 'white' as keyof BrandColors },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium truncate flex-1">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <input 
                      type="color" 
                      value={brandColors[item.key]} 
                      onChange={(e) => handleColorChange(item.key, e.target.value)}
                      className="w-7 h-7 rounded-lg border border-slate-700 cursor-pointer bg-transparent"
                    />
                    <input 
                      type="text" 
                      value={brandColors[item.key]} 
                      onChange={(e) => handleColorChange(item.key, e.target.value)}
                      className={`w-20 rounded-lg border px-2 py-1 text-xs font-mono font-bold uppercase text-center outline-none ${
                        isDarkTheme ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PREVIEW CANVAS & STUDIO TABS (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* TAB NAVIGATOR */}
          <div className={`flex items-center justify-between border-b pb-4 flex-wrap gap-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className={`flex items-center gap-2 p-1.5 rounded-2xl border ${
              isDarkTheme ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-200/60 border-slate-300'
            }`}>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'preview' 
                    ? 'bg-[#00F5EF] text-[#0B181A] shadow-md' 
                    : `${isDarkTheme ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'}`
                }`}
              >
                <Eye className="w-4 h-4" />
                LIVE CAROUSEL ({data.slides.length})
              </button>

              <button
                onClick={() => setActiveTab('post_copy')}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'post_copy' 
                    ? 'bg-[#EFA545] text-[#0B181A] shadow-md' 
                    : `${isDarkTheme ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'}`
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                VIRAL CAPTION COPY
              </button>

              <button
                onClick={() => setActiveTab('editor')}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'editor' 
                    ? `${isDarkTheme ? 'bg-white text-slate-900 shadow-md' : 'bg-slate-900 text-white shadow-md'}` 
                    : `${isDarkTheme ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'}`
                }`}
              >
                <Sliders className="w-4 h-4" />
                COMPLETE SLIDE EDITOR
              </button>
            </div>

            <div className="text-xs font-mono opacity-80 flex items-center gap-2">
              <span>Aspect Ratio:</span>
              <strong className="text-[#00F5EF] border border-[#00F5EF]/30 px-2 py-1 rounded bg-[#00F5EF]/10">{dimensions}</strong>
            </div>
          </div>

          {/* TAB 1: LIVE CAROUSEL PREVIEW VIEW */}
          {activeTab === 'preview' && (
            <div className="space-y-6">
              
              {/* CANVAS CONTAINER */}
              <div className={`border rounded-3xl p-6 lg:p-10 flex flex-col items-center justify-center min-h-[660px] relative overflow-hidden shadow-2xl transition-all ${
                isDarkTheme ? 'bg-slate-950/90 border-slate-800' : 'bg-slate-200/50 border-slate-300'
              }`}>
                
                {/* SLIDE CANVAS WRAPPER */}
                <div 
                  style={{ 
                    width: `${(dimensions === '1200x1500' ? 1200 : 1080) * previewScale}px`, 
                    height: `${(dimensions === '1200x1500' ? 1500 : 1350) * previewScale}px`
                  }} 
                  className="relative transition-all duration-300 shadow-2xl rounded-lg overflow-hidden"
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

                {/* OVERLAY NAVIGATION CONTROLS (ARROWS) */}
                <button
                  onClick={() => setActiveSlideIndex(prev => Math.max(0, prev - 1))}
                  disabled={activeSlideIndex === 0}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-slate-900/80 hover:bg-[#00F5EF] text-white hover:text-[#0B181A] disabled:opacity-20 disabled:pointer-events-none transition-all border border-slate-700 backdrop-blur shadow-xl z-20 cursor-pointer"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>

                <button
                  onClick={() => setActiveSlideIndex(prev => Math.min(data.slides.length - 1, prev + 1))}
                  disabled={activeSlideIndex === data.slides.length - 1}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-slate-900/80 hover:bg-[#00F5EF] text-white hover:text-[#0B181A] disabled:opacity-20 disabled:pointer-events-none transition-all border border-slate-700 backdrop-blur shadow-xl z-20 cursor-pointer"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>

                <div className="absolute bottom-6 font-mono text-xs opacity-60">
                  Slide {activeSlideIndex + 1} of {data.slides.length}
                </div>
              </div>

              {/* THUMBNAIL TRACKER */}
              <div className="flex items-center justify-start gap-3 overflow-x-auto pb-4 px-2 scrollbar-thin">
                {data.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all flex-shrink-0 cursor-pointer ${
                      activeSlideIndex === idx 
                        ? 'bg-[#00F5EF]/15 border-2 border-[#00F5EF] scale-105 shadow-lg' 
                        : `${isDarkTheme ? 'bg-slate-900/40 border border-slate-800 opacity-60 hover:opacity-100' : 'bg-white border border-slate-300 opacity-70 hover:opacity-100'}`
                    }`}
                  >
                    <div 
                      className="w-12 h-16 rounded-lg overflow-hidden relative pointer-events-none shadow"
                      style={{ backgroundColor: s.themeMode === 'light_editorial' ? brandColors.ice : brandColors.obsidian }}
                    >
                      <div className="absolute inset-0 scale-[0.044] origin-top-left">
                        <SlideRenderer slide={s} totalSlides={data.slides.length} brandColors={brandColors} scale={1} dimensions={dimensions} />
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold">#{s.slideNumber}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: LINKEDIN VIRAL CAPTION COPY */}
          {activeTab === 'post_copy' && (
            <div className={`border rounded-3xl p-8 space-y-6 shadow-xl ${
              isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between border-b pb-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
                <div>
                  <h3 className="text-xl font-bold font-mono text-[#EFA545]">ACCOMPANYING LINKEDIN POST</h3>
                  <p className="text-xs opacity-70">Formatted with executive white space and scannable bullet points</p>
                </div>
                <button
                  onClick={copyPostCaption}
                  className="px-4 py-2.5 rounded-xl bg-[#EFA545] text-[#0B181A] font-mono font-bold text-xs flex items-center gap-2 hover:opacity-90 transition-all cursor-pointer shadow-md"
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
                <span>Executive Tip: Upload the unified PDF document on LinkedIn and paste this exact caption above it for maximum feed distribution.</span>
              </div>
            </div>
          )}

          {/* TAB 3: COMPLETE SLIDE EDITOR */}
          {activeTab === 'editor' && (
            <div className={`border rounded-3xl p-8 space-y-8 shadow-xl animate-in fade-in ${
              isDarkTheme ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className={`flex items-center justify-between border-b pb-4 flex-wrap gap-4 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded bg-[#00F5EF] text-[#0B181A] font-mono font-black text-sm">
                    SLIDE #{currentSlide.slideNumber}
                  </span>
                  <h3 className="text-lg font-bold font-mono">COMPLETE SLIDE EDITOR</h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateCurrentSlide({ themeMode: currentSlide.themeMode === 'dark_obsidian' ? 'light_editorial' : 'dark_obsidian' })}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer ${
                      isDarkTheme ? 'border-slate-700 hover:border-[#00F5EF] text-slate-300' : 'border-slate-300 hover:border-[#00F5EF] text-slate-700'
                    }`}
                  >
                    <Palette className="w-3.5 h-3.5 text-[#00F5EF]" />
                    {currentSlide.themeMode === 'dark_obsidian' ? 'Switch Light Canvas' : 'Switch Obsidian Dark'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold opacity-70">SLIDE HOOK TITLE</label>
                  <input
                    type="text"
                    value={currentSlide.title}
                    onChange={(e) => updateCurrentSlide({ title: e.target.value })}
                    className={`w-full rounded-xl border p-3.5 text-sm uppercase font-bold outline-none focus:border-[#00F5EF] ${
                      isDarkTheme ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
                    }`}
                  >
                  </input>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold opacity-70">CATEGORY TAG INDICATOR</label>
                  <input
                    type="text"
                    value={currentSlide.categoryTag || ''}
                    onChange={(e) => updateCurrentSlide({ categoryTag: e.target.value })}
                    className={`w-full rounded-xl border p-3.5 text-sm font-mono uppercase outline-none focus:border-[#00F5EF] text-[#00F5EF] ${
                      isDarkTheme ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-bold opacity-70">DIAGRAM LAYOUT STRUCTURE</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'cover_hook', label: 'Hook Cover' },
                    { id: 'process_arrows', label: 'Process Arrows' },
                    { id: 'comparison_boxes', label: 'Comparisons' },
                    { id: 'framework_pillars', label: 'Pillar Grid' },
                    { id: 'stats_callout', label: 'Stats ROI' },
                    { id: 'quote_highlight', label: 'Quote Callout' },
                    { id: 'summary_cta', label: 'Summary CTA' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => updateCurrentSlide({ layout: l.id as SlideLayout })}
                      className={`p-3 rounded-xl border font-mono text-xs text-center transition-all cursor-pointer ${
                        currentSlide.layout === l.id 
                          ? 'bg-[#00F5EF] text-[#0B181A] font-bold border-[#00F5EF] shadow-md' 
                          : `${isDarkTheme ? 'border-slate-800 hover:border-slate-600 text-slate-400' : 'border-slate-300 hover:border-slate-400 text-slate-700 bg-slate-50'}`
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* BOXES EDITOR */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold opacity-70 block">
                    VISUAL EXPLANATORY BOXES ({currentSlide.boxes.length})
                  </label>
                  <button
                    onClick={addBoxToSlide}
                    className="px-3.5 py-1.5 rounded-lg bg-[#00F5EF]/15 border border-[#00F5EF]/40 text-[#00F5EF] text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-[#00F5EF] hover:text-[#0B181A] transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> ADD BOX
                  </button>
                </div>

                <div className="space-y-4">
                  {currentSlide.boxes.map((b, bIdx) => (
                    <div key={b.id} className={`p-5 rounded-2xl border space-y-3 relative ${
                      isDarkTheme ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-300'
                    }`}>
                      <button
                        onClick={() => removeBoxFromSlide(b.id)}
                        className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-3">
                          <label className="text-[10px] font-mono opacity-60 block mb-1">BOX TITLE</label>
                          <input
                            type="text"
                            value={b.title}
                            onChange={(e) => {
                              const newBoxes = [...currentSlide.boxes];
                              newBoxes[bIdx] = { ...b, title: e.target.value };
                              updateCurrentSlide({ boxes: newBoxes });
                            }}
                            className={`w-full rounded-lg border p-2 text-xs uppercase font-bold outline-none ${
                              isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                            }`}
                          />
                        </div>

                        <div className="sm:col-span-6">
                          <label className="text-[10px] font-mono opacity-60 block mb-1">VISUAL DESCRIPTION</label>
                          <input
                            type="text"
                            value={b.description}
                            onChange={(e) => {
                              const newBoxes = [...currentSlide.boxes];
                              newBoxes[bIdx] = { ...b, description: e.target.value };
                              updateCurrentSlide({ boxes: newBoxes });
                            }}
                            className={`w-full rounded-lg border p-2 text-xs outline-none ${
                              isDarkTheme ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-300 text-slate-800'
                            }`}
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <label className="text-[10px] font-mono opacity-60 block mb-1">ACCENT HEX</label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={b.accentColor || brandColors.cyan}
                              onChange={(e) => {
                                const newBoxes = [...currentSlide.boxes];
                                newBoxes[bIdx] = { ...b, accentColor: e.target.value };
                                updateCurrentSlide({ boxes: newBoxes });
                              }}
                              className="w-7 h-7 rounded border border-slate-600 bg-transparent cursor-pointer"
                            />
                            <input
                              type="text"
                              value={b.accentColor || brandColors.cyan}
                              onChange={(e) => {
                                const newBoxes = [...currentSlide.boxes];
                                newBoxes[bIdx] = { ...b, accentColor: e.target.value };
                                updateCurrentSlide({ boxes: newBoxes });
                              }}
                              className={`w-full rounded-lg border p-2 text-xs font-mono uppercase text-center outline-none ${
                                isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-bold opacity-70">BOTTOM VISUAL EXPLANATORY CAPTION</label>
                <input
                  type="text"
                  value={currentSlide.captionExplanation || ''}
                  onChange={(e) => updateCurrentSlide({ captionExplanation: e.target.value })}
                  placeholder="e.g., Swipe to master the exact visual architecture..."
                  className={`w-full rounded-xl border p-3.5 text-sm outline-none focus:border-[#00F5EF] ${
                    isDarkTheme ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-900'
                  }`}
                />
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
