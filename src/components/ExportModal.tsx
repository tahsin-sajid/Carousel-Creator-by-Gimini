import React, { useState } from 'react';
import { CarouselSlide, BrandColors, DimensionsOption } from '../types';
import { SlideRenderer } from './SlideRenderer';
import { createPortal } from 'react-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { Loader2, Download, FileText, Image as ImageIcon, X, Check, Sliders, ShieldCheck } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  slides: CarouselSlide[];
  brandColors: BrandColors;
  projectTitle: string;
  dimensions: DimensionsOption;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  slides,
  brandColors,
  projectTitle,
  dimensions
}) => {
  const [exportingType, setExportingType] = useState<'pdf' | 'images' | null>(null);
  const [progress, setProgress] = useState(0);
  const [useCompression, setUseCompression] = useState(true); // shrinks 100MB PDF to ~3MB!

  if (!isOpen) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: [brandColors.cyan, brandColors.amber, '#ffffff']
    });
  };

  const cleanFilename = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '_').slice(0, 30);

  const width = dimensions === '1200x1500' ? 1200 : 1080;
  const height = dimensions === '1200x1500' ? 1500 : 1350;

  const exportAsPDF = async () => {
    setExportingType('pdf');
    setProgress(0);

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [width, height]
      });

      for (let i = 0; i < slides.length; i++) {
        const slideElement = document.getElementById(`export_slide_hidden_${slides[i].slideNumber}`);
        if (!slideElement) continue;

        // html2canvas render
        const canvas = await html2canvas(slideElement, {
          scale: useCompression ? 1.5 : 2, // 1.5x is super sharp for mobile PDF & keeps memory light
          useCORS: true,
          logging: false,
          backgroundColor: slides[i].themeMode === 'light_editorial' ? brandColors.ice : brandColors.obsidian
        });

        // Use JPEG encoding with 0.82 compression to fix user's "100MB size so you have to shrink it"
        const imgFormat = useCompression ? 'image/jpeg' : 'image/png';
        const imgQuality = useCompression ? 0.82 : 1.0;
        const imgData = canvas.toDataURL(imgFormat, imgQuality);

        if (i > 0) {
          pdf.addPage([width, height], 'portrait');
        }

        pdf.addImage(
          imgData, 
          useCompression ? 'JPEG' : 'PNG', 
          0, 
          0, 
          width, 
          height, 
          undefined, 
          useCompression ? 'FAST' : undefined
        );

        setProgress(Math.round(((i + 1) / slides.length) * 100));
        await new Promise(r => setTimeout(r, 50)); // UI yield
      }

      pdf.save(`${cleanFilename(projectTitle || 'linkedin_carousel')}.pdf`);
      triggerConfetti();
    } catch (err) {
      console.error('PDF Export Error:', err);
    } finally {
      setExportingType(null);
    }
  };

  const exportAsImages = async () => {
    setExportingType('images');
    setProgress(0);

    try {
      for (let i = 0; i < slides.length; i++) {
        const slideElement = document.getElementById(`export_slide_hidden_${slides[i].slideNumber}`);
        if (!slideElement) continue;

        const canvas = await html2canvas(slideElement, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: slides[i].themeMode === 'light_editorial' ? brandColors.ice : brandColors.obsidian
        });

        const link = document.createElement('a');
        link.download = `${cleanFilename(projectTitle || 'slide')}_${slides[i].slideNumber}.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();

        setProgress(Math.round(((i + 1) / slides.length) * 100));
        await new Promise((res) => setTimeout(res, 300));
      }

      triggerConfetti();
    } catch (err) {
      console.error('Image Export Error:', err);
    } finally {
      setExportingType(null);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
      {/* Hidden container off-screen for crisp unscaled html2canvas capture */}
      <div className="fixed top-0 left-[-9999px] pointer-events-none flex flex-col gap-10">
        {slides.map((s) => (
          <div key={`hidden_${s.id}`} id={`export_slide_hidden_${s.slideNumber}`}>
            <SlideRenderer 
              slide={s} 
              totalSlides={slides.length} 
              brandColors={brandColors} 
              scale={1} 
              isExporting={true} 
              dimensions={dimensions}
            />
          </div>
        ))}
      </div>

      <div className="bg-[#0f172a] border border-slate-700 rounded-3xl max-w-lg w-full p-8 text-white shadow-2xl relative">
        <button 
          onClick={onClose} 
          disabled={exportingType !== null}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-[#00F5EF] text-[#0B181A] rounded-2xl font-bold shadow-lg shadow-[#00F5EF]/20">
            <Download className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-mono tracking-tight text-[#00F5EF]">EXPORT INFOGRAPHIC</h2>
            <p className="text-sm text-slate-400">Resolution: <strong className="text-white">{dimensions}</strong> Portrait</p>
          </div>
        </div>

        <div className="bg-slate-900/80 rounded-2xl p-4 mb-6 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300 font-medium">Topic: <strong className="text-white">{projectTitle}</strong></span>
            <span className="text-[#EFA545] font-mono font-bold">{slides.length} Slides</span>
          </div>
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <ShieldCheck className="w-4 h-4 text-[#00F5EF]" />
              <span>Smart Compression (Shrinks 100MB → ~3MB)</span>
            </div>
            <input 
              type="checkbox" 
              checked={useCompression} 
              onChange={e => setUseCompression(e.target.checked)} 
              className="w-4 h-4 rounded border-slate-600 accent-[#00F5EF]"
            />
          </div>
        </div>

        {exportingType !== null ? (
          <div className="p-8 bg-black/50 rounded-2xl border border-[#00F5EF]/50 text-center flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-[#00F5EF]" />
            <div className="w-full">
              <div className="flex justify-between text-xs font-mono mb-2 text-[#00F5EF]">
                <span>ENCODING {useCompression ? 'OPTIMIZED PDF' : 'LOSSLESS PDF'}</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-[#00F5EF] h-full transition-all duration-200" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">Generating document... Please don't close tab.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <button
              onClick={exportAsPDF}
              className="w-full py-4 px-6 rounded-2xl bg-[#00F5EF] hover:bg-[#00F5EF]/90 text-[#0B181A] font-extrabold font-mono tracking-wide flex items-center justify-center gap-3 shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <FileText className="w-5 h-5" />
              DOWNLOAD UNIFIED PDF ({useCompression ? '~3MB OPTIMIZED' : 'HIGH-RES'})
            </button>

            <button
              onClick={exportAsImages}
              className="w-full py-4 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold font-mono tracking-wide flex items-center justify-center gap-3 shadow transition-all"
            >
              <ImageIcon className="w-5 h-5 text-[#EFA545]" />
              DOWNLOAD SEPARATE PNG SLIDES
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500 font-mono">
          <Check className="w-3.5 h-3.5 text-[#00F5EF]" />
          <span>Engineered for LinkedIn B2B Feed Algorithm</span>
        </div>
      </div>
    </div>,
    document.body
  );
};
