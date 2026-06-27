import React from 'react';
import { CarouselSlide, BrandColors, DEFAULT_BRAND_COLORS, DimensionsOption } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { ArrowDown } from 'lucide-react';

interface SlideRendererProps {
  slide: CarouselSlide;
  totalSlides: number;
  brandColors?: BrandColors;
  scale?: number;
  isExporting?: boolean;
  dimensions?: DimensionsOption;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  totalSlides,
  brandColors = DEFAULT_BRAND_COLORS,
  scale = 1,
  isExporting = false,
  dimensions = '1080x1350'
}) => {
  // Base dimensions strictly 1080 x 1350 or 1200 x 1500
  const width = dimensions === '1200x1500' ? 1200 : 1080;
  const height = dimensions === '1200x1500' ? 1500 : 1350;

  const bgStyle: React.CSSProperties = {
    backgroundColor: slide.themeMode === 'light_editorial' ? brandColors.ice : brandColors.obsidian,
    color: slide.themeMode === 'light_editorial' ? brandColors.obsidian : brandColors.white,
    width: `${width}px`,
    height: `${height}px`,
    transform: isExporting ? 'none' : `scale(${scale})`,
    transformOrigin: 'top left',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: dimensions === '1200x1500' ? '90px 80px' : '80px 70px',
    boxSizing: 'border-box',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  };

  const isLight = slide.themeMode === 'light_editorial';

  return (
    <div 
      id={`linkedin_slide_${slide.slideNumber}`} 
      style={bgStyle}
      className="shadow-2xl select-none flex-shrink-0 transition-colors duration-300"
    >
      {/* Background Decorative Grid / Cyber Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10" 
        style={{
          backgroundImage: `radial-gradient(${brandColors.cyan} 1px, transparent 1px), radial-gradient(${brandColors.amber} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
        }}
      />
      <div 
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-15"
        style={{ backgroundColor: brandColors.cyan }}
      />
      <div 
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-10"
        style={{ backgroundColor: brandColors.amber }}
      />

      {/* TOP HEADER: Category Tag & Slide Number Indicator */}
      <div className="relative z-10 flex items-center justify-between border-b pb-6" style={{ borderColor: isLight ? 'rgba(11,24,26,0.1)' : 'rgba(255,255,255,0.15)' }}>
        <div className="flex items-center gap-3">
          <span 
            className="w-3 h-3 rounded-full animate-pulse" 
            style={{ backgroundColor: brandColors.cyan }}
          />
          <span className="font-mono text-xl font-bold tracking-widest uppercase" style={{ color: brandColors.cyan }}>
            {slide.categoryTag || 'INFOGRAPHIC FRAMEWORK'}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xl font-semibold opacity-70">
          <span className="px-3 py-1 rounded-full border" style={{ borderColor: brandColors.cyan, color: brandColors.cyan }}>
            {slide.slideNumber} / {totalSlides}
          </span>
        </div>
      </div>

      {/* MAIN TITLE & SUBTITLE SECTION */}
      <div className="relative z-10 my-8">
        <h1 
          className="text-6xl font-extrabold tracking-tight uppercase leading-tight mb-4"
          style={{ color: isLight ? brandColors.obsidian : brandColors.white }}
        >
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className="text-2xl font-medium opacity-90 leading-relaxed max-w-3xl" style={{ color: brandColors.amber }}>
            {slide.subtitle}
          </p>
        )}
      </div>

      {/* CENTRAL VISUAL DIAGRAM / BOX LAYOUT SECTION */}
      <div className="relative z-10 flex-1 flex flex-col justify-center my-6">
        {renderLayoutContent(slide, brandColors, isLight)}
      </div>

      {/* BOTTOM FOOTER: Visual Explanatory Caption & Brand Footer */}
      <div className="relative z-10 mt-6 pt-6 border-t flex flex-col gap-4" style={{ borderColor: isLight ? 'rgba(11,24,26,0.1)' : 'rgba(255,255,255,0.15)' }}>
        {slide.captionExplanation && (
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-opacity-10 backdrop-blur-sm border" style={{ backgroundColor: isLight ? 'rgba(11,24,26,0.04)' : 'rgba(255,255,255,0.05)', borderColor: brandColors.cyan }}>
            <div className="p-2 rounded-xl" style={{ backgroundColor: brandColors.cyan, color: brandColors.obsidian }}>
              <DynamicIcon name="Lightbulb" className="w-6 h-6" />
            </div>
            <div>
              <span className="font-mono text-sm font-bold tracking-wider uppercase block mb-1" style={{ color: brandColors.cyan }}>
                Core Visual Takeaway
              </span>
              <p className="text-xl font-normal leading-snug opacity-95">
                {slide.captionExplanation}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-base font-mono opacity-60">
          <span>CREATED WITH LINKEDIN INFOGRAPHIC STUDIO</span>
          <span>SWIPE →</span>
        </div>
      </div>
    </div>
  );
};

// Helper to render specific slide layouts
function renderLayoutContent(slide: CarouselSlide, brandColors: BrandColors, isLight: boolean) {
  const { layout, boxes, arrowDirection } = slide;

  switch (layout) {
    case 'cover_hook':
      return (
        <div className="flex flex-col gap-6">
          {boxes.map((box) => (
            <div 
              key={box.id}
              className="relative p-8 rounded-3xl border-2 transition-all duration-300 flex items-start gap-6"
              style={{
                backgroundColor: box.isHighlighted ? `${brandColors.cyan}14` : isLight ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.04)',
                borderColor: box.accentColor || (box.isHighlighted ? brandColors.cyan : 'rgba(255,255,255,0.15)'),
                boxShadow: box.isHighlighted ? `0 0 30px ${brandColors.cyan}25` : 'none'
              }}
            >
              {box.badge && (
                <span className="absolute -top-4 right-8 px-4 py-1 rounded-full text-sm font-mono font-bold uppercase tracking-wider" style={{ backgroundColor: box.accentColor || brandColors.cyan, color: brandColors.obsidian }}>
                  {box.badge}
                </span>
              )}
              <div className="p-5 rounded-2xl flex-shrink-0" style={{ backgroundColor: box.accentColor || brandColors.cyan, color: brandColors.obsidian }}>
                <DynamicIcon name={box.icon || 'Zap'} className="w-10 h-10" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-2 uppercase tracking-wide" style={{ color: box.accentColor || brandColors.cyan }}>
                  {box.title}
                </h3>
                <p className="text-2xl leading-relaxed opacity-90">
                  {box.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      );

    case 'process_arrows':
      return (
        <div className="flex flex-col gap-4">
          {boxes.map((box, idx) => (
            <React.Fragment key={box.id}>
              <div 
                className="relative p-7 rounded-3xl border-2 flex items-center gap-6"
                style={{
                  backgroundColor: box.isHighlighted ? `${brandColors.amber}1A` : isLight ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.04)',
                  borderColor: box.isHighlighted ? brandColors.amber : brandColors.cyan,
                }}
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-mono text-2xl font-extrabold flex-shrink-0" style={{ backgroundColor: box.accentColor || brandColors.cyan, color: brandColors.obsidian }}>
                  {box.badge || idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <DynamicIcon name={box.icon || 'CheckCircle2'} className="w-6 h-6" style={{ color: box.accentColor || brandColors.cyan }} />
                    <h3 className="text-3xl font-bold uppercase tracking-wide">
                      {box.title}
                    </h3>
                  </div>
                  <p className="text-xl leading-normal opacity-90">
                    {box.description}
                  </p>
                </div>
              </div>

              {idx < boxes.length - 1 && (arrowDirection !== 'none') && (
                <div className="flex justify-center my-1">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border border-dashed" style={{ borderColor: brandColors.cyan, color: brandColors.cyan }}>
                    <ArrowDown className="w-8 h-8 animate-bounce" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      );

    case 'comparison_boxes':
      return (
        <div className="grid grid-cols-1 gap-6">
          {boxes.map((box) => (
            <div 
              key={box.id}
              className="p-8 rounded-3xl border-2 relative overflow-hidden flex items-start gap-6"
              style={{
                backgroundColor: box.isHighlighted ? `${brandColors.cyan}14` : 'rgba(255,255,255,0.03)',
                borderColor: box.isHighlighted ? brandColors.cyan : 'rgba(255,255,255,0.2)'
              }}
            >
              {box.badge && (
                <div className="absolute top-0 right-0 px-6 py-2 rounded-bl-2xl font-mono text-base font-extrabold uppercase tracking-wider" style={{ backgroundColor: box.isHighlighted ? brandColors.cyan : brandColors.amber, color: brandColors.obsidian }}>
                  {box.badge}
                </div>
              )}
              <div className="p-4 rounded-2xl mt-2 flex-shrink-0" style={{ backgroundColor: box.isHighlighted ? brandColors.cyan : 'rgba(255,255,255,0.1)', color: box.isHighlighted ? brandColors.obsidian : brandColors.white }}>
                <DynamicIcon name={box.icon || (box.isHighlighted ? 'CheckCircle2' : 'XCircle')} className="w-10 h-10" />
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-3xl font-extrabold mb-3 uppercase tracking-wide" style={{ color: box.isHighlighted ? brandColors.cyan : brandColors.white }}>
                  {box.title}
                </h3>
                <p className="text-2xl leading-relaxed opacity-90">
                  {box.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      );

    case 'framework_pillars':
      return (
        <div className="grid grid-cols-2 gap-6">
          {boxes.map((box) => (
            <div 
              key={box.id}
              className="p-7 rounded-3xl border flex flex-col justify-between"
              style={{
                backgroundColor: box.isHighlighted ? `${brandColors.cyan}0F` : 'rgba(255,255,255,0.03)',
                borderColor: box.isHighlighted ? brandColors.cyan : 'rgba(255,255,255,0.15)'
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-4 rounded-2xl" style={{ backgroundColor: box.accentColor || brandColors.cyan, color: brandColors.obsidian }}>
                    <DynamicIcon name={box.icon || 'Layers'} className="w-8 h-8" />
                  </div>
                  {box.badge && (
                    <span className="font-mono text-sm px-3 py-1 rounded-full border" style={{ borderColor: brandColors.cyan, color: brandColors.cyan }}>
                      {box.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2 uppercase tracking-wide" style={{ color: box.accentColor || brandColors.white }}>
                  {box.title}
                </h3>
              </div>
              <p className="text-xl leading-snug opacity-85 mt-2">
                {box.description}
              </p>
            </div>
          ))}
        </div>
      );

    case 'stats_callout':
      return (
        <div className="flex flex-col gap-6">
          {boxes.map((box) => (
            <div 
              key={box.id}
              className="p-8 rounded-3xl border-2 flex items-center gap-8 relative overflow-hidden"
              style={{
                backgroundColor: `${brandColors.amber}14`,
                borderColor: brandColors.amber
              }}
            >
              <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                <DynamicIcon name={box.icon || 'BarChart3'} className="w-64 h-64" style={{ color: brandColors.amber }} />
              </div>
              <div className="text-6xl font-black font-mono tracking-tight flex-shrink-0" style={{ color: brandColors.cyan }}>
                {box.badge || 'ROI'}
              </div>
              <div className="h-16 w-1 rounded-full" style={{ backgroundColor: brandColors.amber }} />
              <div className="flex-1 relative z-10">
                <h3 className="text-3xl font-extrabold mb-2 uppercase tracking-wide" style={{ color: brandColors.amber }}>
                  {box.title}
                </h3>
                <p className="text-2xl leading-relaxed opacity-90">
                  {box.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      );

    case 'summary_cta':
      return (
        <div className="flex flex-col gap-5">
          {boxes.map((box) => (
            <div 
              key={box.id}
              className="p-6 rounded-2xl border flex items-center gap-5"
              style={{
                backgroundColor: `${brandColors.cyan}0D`,
                borderColor: brandColors.cyan
              }}
            >
              <div className="p-3 rounded-xl" style={{ backgroundColor: brandColors.cyan, color: brandColors.obsidian }}>
                <DynamicIcon name={box.icon || 'CheckCircle2'} className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold uppercase tracking-wide" style={{ color: brandColors.cyan }}>
                    {box.title}
                  </h3>
                  {box.badge && (
                    <span className="font-mono text-xs px-2 py-1 rounded bg-white bg-opacity-10">
                      {box.badge}
                    </span>
                  )}
                </div>
                <p className="text-xl leading-normal opacity-90 mt-1">
                  {box.description}
                </p>
              </div>
            </div>
          ))}
          <div className="mt-4 p-6 rounded-3xl text-center border-2 border-dashed" style={{ borderColor: brandColors.amber, backgroundColor: `${brandColors.amber}14` }}>
            <span className="font-mono text-2xl font-black uppercase tracking-widest block" style={{ color: brandColors.amber }}>
              ↻ REPOST & SAVE FOR LATER
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex flex-col gap-4">
          {boxes.map((box) => (
            <div key={box.id} className="p-6 border rounded-2xl bg-white bg-opacity-5">
              <h3 className="text-2xl font-bold mb-2" style={{ color: brandColors.cyan }}>{box.title}</h3>
              <p className="text-xl opacity-90">{box.description}</p>
            </div>
          ))}
        </div>
      );
  }
}
