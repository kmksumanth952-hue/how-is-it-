import { Category, ClothingItem, Occasion, Outfit } from '../types';

export function isTopCategory(category: Category): boolean {
  return category === 'Shirts' || category === 'T-Shirts';
}

export function isBottomCategory(category: Category): boolean {
  return category === 'Pants' || category === 'Trousers' || category === 'Shorts';
}

// Evaluate color compatibility score and harmony type
function evaluateColorHarmony(top: ClothingItem, bottom: ClothingItem): {
  score: number;
  type: Outfit['harmonyType'];
  explanation: string;
} {
  const topColor = top.color.toLowerCase();
  const botColor = bottom.color.toLowerCase();

  // White Top + Dark Bottom (Classic High Contrast)
  if (
    (topColor.includes('white') || topColor.includes('ivory')) &&
    (botColor.includes('navy') || botColor.includes('black') || botColor.includes('charcoal') || botColor.includes('indigo'))
  ) {
    return {
      score: 98,
      type: 'Harmonic High-Contrast',
      explanation: `${top.color} and ${bottom.color} produce the pinnacle of high-contrast elegance—a timeless sartorial anchor that feels clean, intentional, and balanced.`,
    };
  }

  // Dark Top + Light Bottom (Inverted Contrast)
  if (
    (topColor.includes('black') || topColor.includes('charcoal') || topColor.includes('navy')) &&
    (botColor.includes('beige') || botColor.includes('sand') || botColor.includes('oatmeal') || botColor.includes('white') || botColor.includes('stone'))
  ) {
    return {
      score: 95,
      type: 'Harmonic High-Contrast',
      explanation: `The depth of the ${top.color} top anchors the look against the relaxed lightness of ${bottom.color}, projecting tailored authority with ease.`,
    };
  }

  // Navy + Beige / Camel / Khaki (The French Riviera Classic)
  if (
    (topColor.includes('navy') && (botColor.includes('beige') || botColor.includes('camel') || botColor.includes('khaki') || botColor.includes('sand'))) ||
    ((topColor.includes('beige') || topColor.includes('camel') || topColor.includes('sand')) && botColor.includes('navy'))
  ) {
    return {
      score: 97,
      type: 'Complementary Accent',
      explanation: `Navy and ${bottom.color} are the gold standard of effortless smart dressing, combining cool maritime navy with warm organic earth tones.`,
    };
  }

  // Olive / Sage Green + Earthy Beige / Denim / Black
  if (topColor.includes('olive') || topColor.includes('sage') || topColor.includes('green')) {
    if (botColor.includes('beige') || botColor.includes('stone') || botColor.includes('oatmeal')) {
      return {
        score: 94,
        type: 'Neutral Tone-on-Tone',
        explanation: `${top.color} and ${bottom.color} form an organic, muted earth-tone harmony that is understated and modern.`,
      };
    }
    if (botColor.includes('black') || botColor.includes('charcoal') || botColor.includes('indigo')) {
      return {
        score: 92,
        type: 'Harmonic High-Contrast',
        explanation: `The botanical tones of ${top.color} bring rich dimension to the deep base of ${bottom.color}.`,
      };
    }
  }

  // Terracotta / Rust + Neutrals
  if (topColor.includes('terracotta') || topColor.includes('rust')) {
    if (botColor.includes('white') || botColor.includes('beige') || botColor.includes('navy') || botColor.includes('olive')) {
      return {
        score: 94,
        type: 'Complementary Accent',
        explanation: `Warm terracotta provides a statement focal point that pairs naturally with neutral grounding bottoms.`,
      };
    }
  }

  // All Black / Charcoal Monochrome
  if (
    (topColor.includes('black') || topColor.includes('charcoal')) &&
    (botColor.includes('black') || botColor.includes('charcoal'))
  ) {
    return {
      score: 90,
      type: 'Monochromatic Sophistication',
      explanation: `Full dark monochrome creates a streamlined silhouette with sleek urban minimalism. Varying textures ensure visual depth.`,
    };
  }

  // Default balanced calculation
  return {
    score: 86,
    type: 'Analogous Soft Balance',
    explanation: `The muted shades of ${top.color} and ${bottom.color} complement each other seamlessly without overwhelming visual conflict.`,
  };
}

// Evaluate occasion compatibility
function evaluateOccasionScore(
  top: ClothingItem,
  bottom: ClothingItem,
  occasion: Occasion
): { score: number; tip: string; title: string } {
  const isShorts = bottom.category === 'Shorts';
  const isButtonDown = top.category === 'Shirts';
  const isTee = top.category === 'T-Shirts';

  switch (occasion) {
    case 'Formal':
      if (isShorts) return { score: 10, tip: '', title: 'Incompatible for Formal' };
      if (isButtonDown && bottom.category === 'Trousers') {
        return {
          score: 98,
          tip: `Tuck the ${top.name} cleanly into your ${bottom.name} and align the shirt placket directly with the trouser waistband.`,
          title: 'The Sartorial Formal',
        };
      }
      if (isButtonDown && bottom.category === 'Pants') {
        return {
          score: 90,
          tip: `Button the ${top.name} fully with a neat tuck into your ${bottom.name} for a sharp, tailored line.`,
          title: 'Refined Executive',
        };
      }
      return { 
        score: 65, 
        tip: `Tuck your ${top.name} into the ${bottom.name} to maximize formal structure.`, 
        title: 'Elevated Formal' 
      };

    case 'Smart Casual':
      if (isShorts && bottom.style !== 'smart-casual') return { score: 40, tip: '', title: 'Too Casual' };
      if (isButtonDown && (bottom.category === 'Trousers' || bottom.category === 'Pants')) {
        return {
          score: 97,
          tip: `Unfasten the top 1-2 buttons of the ${top.name} and roll the sleeves up twice to your forearms over your ${bottom.name}.`,
          title: 'The Modern Classic',
        };
      }
      if (isTee && bottom.category === 'Trousers') {
        return {
          score: 92,
          tip: `French-tuck the front hem of the ${top.name} into the waistband of your ${bottom.name} to showcase the trouser rise and fit.`,
          title: 'Artisan Smart Casual',
        };
      }
      return {
        score: 88,
        tip: `Wear the ${top.name} neatly draped over the ${bottom.name} with relaxed sleeve adjustments.`,
        title: 'Refined Smart Look',
      };

    case 'Date':
      if (isShorts) {
        return {
          score: 75,
          tip: `Keep the ${top.name} untucked over your ${bottom.name} for a relaxed, approachable daytime setting.`,
          title: 'Riviera Casual Date',
        };
      }
      if (isButtonDown) {
        return {
          score: 96,
          tip: `Leave the collar open and roll the ${top.name} cuffs neatly to balance the silhouette with your ${bottom.name}.`,
          title: 'Intimate Evening Look',
        };
      }
      return {
        score: 91,
        tip: `The ${top.fit.toLowerCase()} cut of your ${top.name} provides clean natural drape against your ${bottom.name}.`,
        title: 'Effortless Modern Date',
      };

    case 'Party':
      if (top.color.toLowerCase().includes('black') || top.color.toLowerCase().includes('terracotta') || top.pattern.includes('Stripe')) {
        return {
          score: 95,
          tip: `Wear your ${top.name} slightly open or loosely untucked above the ${bottom.name} for high-energy movement and drape.`,
          title: 'Night Out Statement',
        };
      }
      return {
        score: 89,
        tip: `Style the ${top.name} with an asymmetrical half-tuck into the ${bottom.name} for a relaxed evening vibe.`,
        title: 'Curated Socialite',
      };

    case 'Summer':
      if (isShorts) {
        return {
          score: 98,
          tip: `Wear the ${top.name} untucked with sleeves rolled to let the breezy fabric flow freely over your ${bottom.name}.`,
          title: 'Riviera Summer Escape',
        };
      }
      if (top.material.includes('Linen') || bottom.material.includes('Linen')) {
        return {
          score: 95,
          tip: `Roll the cuffs of the ${bottom.name} up 1-2 turns to match the lightweight, relaxed drape of your ${top.name}.`,
          title: 'Airy Summer Stroll',
        };
      }
      return {
        score: 88,
        tip: `Keep the ${top.name} loose over your ${bottom.name} for maximum airflow and cooling comfort.`,
        title: 'Sunlit Essential',
      };

    case 'Winter':
      if (isShorts) return { score: 15, tip: '', title: 'Too Cold for Shorts' };
      if (bottom.category === 'Trousers' || bottom.category === 'Pants') {
        return {
          score: 94,
          tip: `Full tuck the ${top.name} into the ${bottom.name} to retain body heat and create a structured, insulated profile.`,
          title: 'Structured Winter Silhouette',
        };
      }
      return {
        score: 86,
        tip: `Fasten all buttons on your ${top.name} and tuck into the ${bottom.name} for a secure, warm fit.`,
        title: 'Winter Warmth',
      };

    case 'Everyday / College':
    case 'Casual':
    default:
      if (isTee && (bottom.category === 'Pants' || bottom.category === 'Shorts')) {
        return {
          score: 95,
          tip: `Let the ${top.name} fall naturally over the ${bottom.name} for an effortless, balanced day-to-day silhouette.`,
          title: 'The Daily Minimalist',
        };
      }
      if (isButtonDown && bottom.category === 'Pants') {
        return {
          score: 94,
          tip: `Wear your ${top.name} untucked with cuffs pushed up to the mid-forearms over the ${bottom.name}.`,
          title: 'Relaxed Daily Balance',
        };
      }
      return {
        score: 89,
        tip: `The natural fit of your ${top.name} harmonizes effortlessly with the cut of your ${bottom.name}.`,
        title: 'Effortless Everyday',
      };
  }
}

// Main Outfit Generator matching all tops against all bottoms
export function generateOutfits(
  wardrobe: ClothingItem[],
  occasion: Occasion = 'Everyday / College',
  focusItemId?: string
): Outfit[] {
  const tops = wardrobe.filter(i => isTopCategory(i.category));
  const bottoms = wardrobe.filter(i => isBottomCategory(i.category));

  if (tops.length === 0 || bottoms.length === 0) {
    return [];
  }

  const allCombinations: Outfit[] = [];

  tops.forEach(top => {
    bottoms.forEach(bottom => {
      // If a specific item is focused, ensure it is included
      if (focusItemId && top.id !== focusItemId && bottom.id !== focusItemId) {
        return;
      }

      // Strict Rule: No Shorts for Formal occasions
      if (occasion === 'Formal' && bottom.category === 'Shorts') {
        return;
      }

      // Strict Rule: Winter rejects shorts
      if (occasion === 'Winter' && bottom.category === 'Shorts') {
        return;
      }

      // Color analysis
      const colorResult = evaluateColorHarmony(top, bottom);

      // Occasion analysis
      const occasionResult = evaluateOccasionScore(top, bottom, occasion);

      // Style score
      let styleScore = 85;
      if (top.style === bottom.style) styleScore += 10;
      if (
        (top.style === 'smart-casual' && bottom.style === 'formal') ||
        (top.style === 'formal' && bottom.style === 'smart-casual') ||
        (top.style === 'minimalist' && bottom.style === 'casual') ||
        (top.style === 'casual' && bottom.style === 'smart-casual')
      ) {
        styleScore += 8;
      }

      // Pattern balance bonus: Solid + Solid is clean (+5), Pattern + Solid is balanced (+5), Pattern + Pattern gets penalty (-10)
      if (top.pattern !== 'Solid' && bottom.pattern !== 'Solid' && top.pattern === bottom.pattern) {
        styleScore -= 12;
      } else {
        styleScore += 4;
      }

      const finalColorScore = Math.min(Math.max(colorResult.score, 60), 99);
      const finalStyleScore = Math.min(Math.max(styleScore, 65), 99);
      const finalOccasionScore = Math.min(Math.max(occasionResult.score, 60), 99);

      // Weighted score
      const totalScore = Math.round(
        finalColorScore * 0.45 + finalStyleScore * 0.35 + finalOccasionScore * 0.20
      );

      // Generate compelling editorial why-it-works description
      const fullReason = `${colorResult.explanation} The combination of the ${top.fit.toLowerCase()} ${top.category.slice(0, -1).toLowerCase()} in ${top.material} with the ${bottom.fit.toLowerCase()} ${bottom.category.toLowerCase()} creates a balanced visual weight suited for ${occasion}.`;

      allCombinations.push({
        id: `outfit-${top.id}-${bottom.id}-${occasion.replace(/[^a-zA-Z0-9]/g, '')}`,
        title: occasionResult.title,
        top,
        bottom,
        score: Math.min(totalScore, 99),
        colorHarmonyScore: finalColorScore,
        styleCompatibilityScore: finalStyleScore,
        occasionSuitabilityScore: finalOccasionScore,
        harmonyType: colorResult.type,
        reason: fullReason,
        stylingTip: occasionResult.tip,
        occasion,
        vibe: `${top.style} meets ${bottom.style}`,
      });
    });
  });

  // Sort by highest score first and return top 5 unique recommendations
  return allCombinations.sort((a, b) => b.score - a.score).slice(0, 5);
}

// "Surprise Me" smart stylish randomizer
export function generateSurpriseOutfit(wardrobe: ClothingItem[]): Outfit | null {
  const occasions: Occasion[] = ['Smart Casual', 'Everyday / College', 'Date', 'Casual', 'Summer', 'Party'];
  const randomOccasion = occasions[Math.floor(Math.random() * occasions.length)];
  const outfits = generateOutfits(wardrobe, randomOccasion);

  if (outfits.length === 0) return null;
  // Pick one from top 3 with highest quality
  const pickPool = outfits.slice(0, Math.min(outfits.length, 3));
  return pickPool[Math.floor(Math.random() * pickPool.length)];
}
