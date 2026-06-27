export interface SlideBox {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon?: string;
  accentColor?: string; // allow any custom hex string e.g. #00F5EF
  isHighlighted?: boolean;
}

export type SlideLayout = 
  | 'cover_hook' 
  | 'process_arrows' 
  | 'comparison_boxes' 
  | 'framework_pillars' 
  | 'stats_callout' 
  | 'quote_highlight' 
  | 'summary_cta';

export interface CarouselSlide {
  id: string;
  slideNumber: number;
  layout: SlideLayout;
  title: string;
  subtitle?: string;
  categoryTag?: string;
  boxes: SlideBox[];
  arrowDirection?: 'horizontal' | 'vertical' | 'none';
  captionExplanation?: string;
  themeMode: 'dark_obsidian' | 'light_editorial';
}

export interface CarouselData {
  projectTitle: string;
  accompanyingPostText: string;
  hashtags: string[];
  slides: CarouselSlide[];
}

export interface BrandColors {
  cyan: string;     // Primary Accent
  amber: string;    // Secondary Accent
  obsidian: string; // Dark Canvas
  ice: string;      // Light Canvas
  white: string;    // Text / Bright
}

export const DEFAULT_BRAND_COLORS: BrandColors = {
  cyan: '#00F5EF',
  amber: '#EFA545',
  obsidian: '#0B181A',
  ice: '#E4EAED',
  white: '#FFFFFF',
};

export type DimensionsOption = '1080x1350' | '1200x1500';
