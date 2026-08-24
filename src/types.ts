export type Category = 'Shirts' | 'T-Shirts' | 'Pants' | 'Trousers' | 'Shorts';

export type Occasion = 
  | 'Everyday / College'
  | 'Casual'
  | 'Party'
  | 'Date'
  | 'Formal'
  | 'Smart Casual'
  | 'Summer'
  | 'Winter';

export type StyleType = 
  | 'casual' 
  | 'formal' 
  | 'smart-casual' 
  | 'sporty' 
  | 'streetwear' 
  | 'minimalist' 
  | 'classic';

export type FitType = 'Tailored' | 'Relaxed' | 'Slim' | 'Oversized' | 'Regular';

export interface ClothingItem {
  id: string;
  name: string;
  image: string;
  category: Category;
  color: string;
  hex: string;
  secondaryColors: string[];
  pattern: string;
  style: StyleType;
  material: string;
  fit: FitType;
  seasons: string[];
  tags: string[];
  addedAt: number;
}

export interface Outfit {
  id: string;
  title: string;
  top: ClothingItem;
  bottom: ClothingItem;
  score: number;
  colorHarmonyScore: number;
  styleCompatibilityScore: number;
  occasionSuitabilityScore: number;
  harmonyType: 
    | 'Harmonic High-Contrast'
    | 'Neutral Tone-on-Tone'
    | 'Analogous Soft Balance'
    | 'Complementary Accent'
    | 'Monochromatic Sophistication';
  reason: string;
  stylingTip: string;
  occasion: Occasion;
  vibe: string;
  savedAt?: number;
}

export interface ColorHarmonyGuide {
  name: string;
  description: string;
  palette: string[];
  example: string;
}

export interface DailyStylistQuery {
  destination: string;
  weather: 'Hot & Sunny' | 'Mild & Pleasant' | 'Cool & Breezy' | 'Cold' | 'Rainy';
  vibe: 'Relaxed Casual' | 'Sharp & Polished' | 'Effortless Minimalist' | 'Streetwear Vibe';
}
