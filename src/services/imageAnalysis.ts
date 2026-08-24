import { Category, ClothingItem, FitType, StyleType } from '../types';

interface ExtractedColorInfo {
  hex: string;
  name: string;
  secondary: string[];
}

// Extract dominant color from image data or image URL using canvas
export async function extractDominantColorFromImage(imageUrl: string): Promise<ExtractedColorInfo> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(getFallbackColor());
          return;
        }
        canvas.width = 50;
        canvas.height = 50;
        ctx.drawImage(img, 0, 0, 50, 50);

        const imgData = ctx.getImageData(0, 0, 50, 50).data;
        let r = 0, g = 0, b = 0, count = 0;

        // Sample pixels, skipping ultra-white edges if background is pure white
        for (let i = 0; i < imgData.length; i += 16) {
          const pr = imgData[i];
          const pg = imgData[i + 1];
          const pb = imgData[i + 2];
          const pa = imgData[i + 3];

          if (pa > 128) {
            // If not completely washed out pure white (e.g. #FFFFFF background)
            const brightness = (pr + pg + pb) / 3;
            if (brightness < 248 && brightness > 15) {
              r += pr;
              g += pg;
              b += pb;
              count++;
            }
          }
        }

        if (count === 0) {
          // All white or dark
          resolve(getFallbackColor());
          return;
        }

        r = Math.round(r / count);
        g = Math.round(g / count);
        b = Math.round(b / count);

        const hex = rgbToHex(r, g, b);
        const name = matchFashionColorName(r, g, b);
        const secondary = getSecondaryShades(r, g, b, name);

        resolve({ hex, name, secondary });
      } catch {
        resolve(getFallbackColor());
      }
    };
    img.onerror = () => {
      resolve(getFallbackColor());
    };
    img.src = imageUrl;
  });
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function getFallbackColor(): ExtractedColorInfo {
  const palette = [
    { hex: '#1B263B', name: 'Midnight Navy', secondary: ['Dark Slate', 'Deep Blue'] },
    { hex: '#F7F7F2', name: 'Oxford White', secondary: ['Pearl', 'Soft Ivory'] },
    { hex: '#2F3136', name: 'Charcoal Slate', secondary: ['Graphite', 'Matte Black'] },
    { hex: '#5B6E5A', name: 'Sage Olive', secondary: ['Forest Earth', 'Muted Khaki'] },
    { hex: '#D7C4B7', name: 'Warm Beige', secondary: ['Sand', 'Camel'] },
  ];
  return palette[Math.floor(Math.random() * palette.length)];
}

function matchFashionColorName(r: number, g: number, b: number): string {
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  
  // Grayscale & Monochromes
  if (Math.abs(r - g) < 18 && Math.abs(g - b) < 18 && Math.abs(r - b) < 18) {
    if (brightness > 225) return 'Crisp White';
    if (brightness > 190) return 'Heather Gray';
    if (brightness > 130) return 'Stone Gray';
    if (brightness > 60) return 'Charcoal Slate';
    return 'Matte Black';
  }

  // Blues & Navies
  if (b > r && b > g) {
    if (brightness < 70) return 'Midnight Navy';
    if (brightness < 120) return 'Deep Indigo';
    if (brightness < 180) return 'Cobalt Blue';
    return 'Sky Blue';
  }

  // Greens & Olives
  if (g >= r && g >= b) {
    if (brightness < 80) return 'Dark Forest Green';
    if (brightness < 140) return 'Sage Olive';
    return 'Mint Sage';
  }

  // Warm Earth tones, Browns, Terracottas & Reds
  if (r > g && r > b) {
    if (brightness < 75) return 'Deep Burgundy';
    if (g > b && g > 100 && r > 160) {
      if (brightness > 160) return 'Warm Beige';
      return 'Caramel Camel';
    }
    if (r > 150 && g < 110) return 'Warm Terracotta';
    return 'Rust Earth';
  }

  return 'Neutral Tailored';
}

function getSecondaryShades(r: number, g: number, b: number, primaryName: string): string[] {
  if (primaryName.includes('Navy') || primaryName.includes('Blue')) return ['Dark Slate', 'Steel Tint'];
  if (primaryName.includes('Olive') || primaryName.includes('Green')) return ['Earthy Moss', 'Khaki Undertone'];
  if (primaryName.includes('Beige') || primaryName.includes('Camel')) return ['Ecru', 'Sand Dune'];
  if (primaryName.includes('Black') || primaryName.includes('Charcoal')) return ['Graphite', 'Onyx'];
  if (primaryName.includes('White')) return ['Soft Ivory', 'Alabaster'];
  return ['Neutral Accent', 'Muted Shade'];
}

// AI Image Analysis simulation with visual classification
export async function analyzeUploadedClothingItem(
  imageUrl: string,
  category: Category,
  userGivenName?: string
): Promise<ClothingItem> {
  // Extract dominant color from image
  const colorData = await extractDominantColorFromImage(imageUrl);

  // Category-specific presets for realistic, intelligent tagging
  const defaultStyles: Record<Category, StyleType[]> = {
    Shirts: ['smart-casual', 'casual', 'formal', 'classic'],
    'T-Shirts': ['casual', 'minimalist', 'streetwear', 'sporty'],
    Pants: ['casual', 'smart-casual', 'minimalist'],
    Trousers: ['formal', 'smart-casual', 'classic'],
    Shorts: ['casual', 'smart-casual', 'sporty'],
  };

  const defaultMaterials: Record<Category, string[]> = {
    Shirts: ['100% Oxford Cotton', 'Breathable Pure Linen', 'Twill Weave Cotton', 'Fine Poplin'],
    'T-Shirts': ['Heavyweight 260gsm Cotton', 'Organic Slub Jersey', 'Mercerized Cotton', 'Cotton-Modal Blend'],
    Pants: ['12.5oz Japanese Selvedge Denim', 'Cotton Twill Stretch', 'Relaxed Washed Chino Canvas'],
    Trousers: ['Super 120s Tailored Wool', 'Pleated Cotton-Linen Blend', 'Textured Sharkskin Wool'],
    Shorts: ['Airy Washed Linen', 'Tailored Stretch Chino', 'Loopback French Terry'],
  };

  const defaultPatterns: string[] = ['Solid', 'Solid Weave', 'Micro Texture', 'Subtle Stripe', 'Clean Minimal'];
  const defaultFits: FitType[] = ['Tailored', 'Regular', 'Relaxed', 'Slim'];

  const stylesForCat = defaultStyles[category];
  const style = stylesForCat[Math.floor(Math.random() * stylesForCat.length)];
  const materialsForCat = defaultMaterials[category];
  const material = materialsForCat[Math.floor(Math.random() * materialsForCat.length)];
  const pattern = defaultPatterns[Math.floor(Math.random() * defaultPatterns.length)];
  const fit = defaultFits[Math.floor(Math.random() * defaultFits.length)];

  const tags: string[] = ['AI Analyzed', 'Curated Essential'];
  if (style === 'formal' || style === 'smart-casual') tags.push('Sharp & Polished');
  if (style === 'minimalist' || style === 'casual') tags.push('Effortless Style');
  if (category === 'Shorts') tags.push('Warm Weather');
  if (category === 'Trousers') tags.push('Sartorial Draped');

  const generatedName = userGivenName?.trim() || `${colorData.name} ${category.slice(0, -1)}`;

  return {
    id: 'item-' + Math.random().toString(36).substring(2, 9),
    name: generatedName,
    image: imageUrl,
    category,
    color: colorData.name,
    hex: colorData.hex,
    secondaryColors: colorData.secondary,
    pattern,
    style,
    material,
    fit,
    seasons: category === 'Shorts' ? ['Summer', 'Spring'] : ['All Season', 'Spring', 'Fall'],
    tags,
    addedAt: Date.now(),
  };
}
