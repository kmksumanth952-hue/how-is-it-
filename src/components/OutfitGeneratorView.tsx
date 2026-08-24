import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Heart, 
  RefreshCw, 
  ThumbsDown, 
  SlidersHorizontal, 
  Palette, 
  CheckCircle2, 
  Layers, 
  Share2, 
  ArrowRight,
  Eye,
  Info,
  Calendar,
  Sun,
  Flame,
  Shirt
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ClothingItem, Occasion, Outfit } from '../types';
import { generateOutfits } from '../services/outfitEngine';

interface OutfitGeneratorViewProps {
  wardrobe: ClothingItem[];
  savedOutfits: Outfit[];
  onSaveOutfit: (outfit: Outfit) => void;
  onOpenUpload: () => void;
  focusItemId?: string;
  onClearFocusItem?: () => void;
}

export const OutfitGeneratorView: React.FC<OutfitGeneratorViewProps> = ({
  wardrobe,
  savedOutfits,
  onSaveOutfit,
  onOpenUpload,
  focusItemId,
  onClearFocusItem,
}) => {
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion>('Smart Casual');
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [selectedOutfitIndex, setSelectedOutfitIndex] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [dislikedIds, setDislikedIds] = useState<string[]>([]);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);
  const [savedSuccessToast, setSavedSuccessToast] = useState<string | null>(null);

  const occasions: { name: Occasion; icon: string; desc: string }[] = [
    { name: 'Everyday / College', icon: '🎒', desc: 'Relaxed versatility, clean layering' },
    { name: 'Smart Casual', icon: '👔', desc: 'Elevated polish, tailored comfort' },
    { name: 'Date', icon: '🕯️', desc: 'Intimate elegance, flattering contrast' },
    { name: 'Casual', icon: '☕', desc: 'Effortless weekend comfort' },
    { name: 'Formal', icon: '🎩', desc: 'Sartorial precision, strictly no shorts' },
    { name: 'Party', icon: '🍸', desc: 'Bold statements, night-out charisma' },
    { name: 'Summer', icon: '☀️', desc: 'Airy linen, breathable shorts & tees' },
    { name: 'Winter', icon: '❄️', desc: 'Structured drape, heavy trousers' },
  ];

  // Auto-generate outfits when occasion changes or wardrobe changes
  const runGeneration = (occasion: Occasion = selectedOccasion, currentFocusId?: string) => {
    setIsGenerating(true);
    setTimeout(() => {
      const generated = generateOutfits(wardrobe, occasion, currentFocusId);
      // Filter out any disliked combinations
      const filtered = generated.filter(o => !dislikedIds.includes(o.id));
      setOutfits(filtered);
      setSelectedOutfitIndex(0);
      setIsGenerating(false);
    }, 400);
  };

  useEffect(() => {
    runGeneration(selectedOccasion, focusItemId);
  }, [selectedOccasion, wardrobe, focusItemId]);

  const handleSave = (outfit: Outfit) => {
    onSaveOutfit(outfit);
    // Fire festive minimalist confetti
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#1A1A1A', '#D7C4B7', '#5B6E5A', '#E3DAC9']
    });
    setSavedSuccessToast(`Saved "${outfit.title}" to My Outfits!`);
    setTimeout(() => setSavedSuccessToast(null), 3000);
  };

  const handleDislike = (outfitId: string) => {
    setDislikedIds(prev => [...prev, outfitId]);
    const updated = outfits.filter(o => o.id !== outfitId);
    setOutfits(updated);
    if (selectedOutfitIndex >= updated.length) {
      setSelectedOutfitIndex(Math.max(0, updated.length - 1));
    }
  };

  const handleShareLook = (outfit: Outfit) => {
    const text = `Check out this AI-curated outfit from FitMatch AI:\n✨ ${outfit.title} (${outfit.score}% Match)\n👕 Top: ${outfit.top.color} ${outfit.top.name}\n👖 Bottom: ${outfit.bottom.color} ${outfit.bottom.name}\n💡 Why it works: ${outfit.reason}`;
    navigator.clipboard.writeText(text);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  const currentOutfit = outfits[selectedOutfitIndex];
  const isCurrentSaved = currentOutfit && savedOutfits.some(s => s.id === currentOutfit.id);

  const focusItem = focusItemId ? wardrobe.find(w => w.id === focusItemId) : null;

  return (
    <div className="space-y-12 pb-20">
      
      {/* Toast notifications */}
      {savedSuccessToast && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#1A1A1A] text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{savedSuccessToast}</span>
        </div>
      )}

      {copiedToast && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#1A1A1A] text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-300" />
          <span>Outfit Specs Copied to Clipboard!</span>
        </div>
      )}

      {/* Focus item notification banner */}
      {focusItem && (
        <div className="bg-white p-4 rounded-xl border border-amber-300 bg-amber-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={focusItem.image} alt={focusItem.name} className="w-12 h-12 object-cover rounded-lg" />
            <div>
              <span className="text-[10px] font-mono-tag uppercase text-amber-800 font-bold">Focus Garment Mode</span>
              <p className="font-serif font-bold text-sm text-[#1A1A1A]">
                Showing best matching pairs for: {focusItem.name} ({focusItem.color})
              </p>
            </div>
          </div>
          <button
            onClick={onClearFocusItem}
            className="text-xs font-mono-tag uppercase tracking-wider font-bold text-[#1A1A1A]/70 hover:text-[#1A1A1A] underline"
          >
            Clear Focus (Show All)
          </button>
        </div>
      )}

      {/* Top Header & Occasion Selector Controls */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-[#1A1A1A]/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-tag uppercase tracking-[0.25em] text-[#1A1A1A]/60 font-bold">
                Intelligent Harmonizer
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-900 rounded-full text-[9px] font-mono-tag font-bold uppercase">
                100% Wardrobe Exclusive ({wardrobe.length} Pieces)
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-serif-display font-bold text-[#1A1A1A] mt-1">
              Find My Perfect Outfit
            </h1>
            <p className="text-xs text-[#1A1A1A]/70 mt-1 max-w-lg">
              AI pairs and harmonizes strictly the exact tops and bottoms present in your wardrobe—no external garments or outside recommendations.
            </p>
          </div>

          <button
            id="btn-generate-outfits-action"
            onClick={() => runGeneration(selectedOccasion, focusItemId)}
            disabled={isGenerating || wardrobe.length < 2}
            className="px-8 py-3.5 bg-[#1A1A1A] hover:bg-black disabled:opacity-40 text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-[#1A1A1A]/10 transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          >
            <Sparkles className={`w-4 h-4 text-amber-400 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Harmonizing...' : '✨ Find My Perfect Outfit'}</span>
          </button>
        </div>

        {/* Occasion Selector Pills */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono-tag uppercase tracking-wider font-bold text-[#1A1A1A]/80">
              Select Occasion Context:
            </span>
            <span className="text-[10px] font-mono-tag text-[#1A1A1A]/50">
              AI adapts combinations & rules
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {occasions.map(occ => (
              <button
                key={occ.name}
                type="button"
                onClick={() => setSelectedOccasion(occ.name)}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  selectedOccasion === occ.name
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md scale-102'
                    : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
                }`}
              >
                <span className="text-lg">{occ.icon}</span>
                <span className="text-[11px] font-bold tracking-tight">{occ.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Outfit Showcase & Ranked Recommendations */}
      {outfits.length > 0 && currentOutfit ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Top 5 Ranked Outfits Selector List */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#1A1A1A]/10">
              <h3 className="font-serif font-bold text-lg text-[#1A1A1A]">
                Top {outfits.length} Recommendations
              </h3>
              <span className="text-[10px] font-mono-tag uppercase text-[#1A1A1A]/60">
                Ranked by AI Score
              </span>
            </div>

            <div className="space-y-3">
              {outfits.map((outfit, index) => {
                const isSelected = selectedOutfitIndex === index;
                const medals = ['🥇 Best Match', '🥈 Great Match', '🥉 Good Match', '#4 Sharp Look', '#5 Alternative'];
                return (
                  <div
                    key={outfit.id}
                    onClick={() => setSelectedOutfitIndex(index)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-white border-[#1A1A1A] shadow-md ring-1 ring-[#1A1A1A]'
                        : 'bg-white/70 border-[#1A1A1A]/10 hover:bg-white hover:border-[#1A1A1A]/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Mini Thumbnails */}
                      <div className="flex -space-x-2 shrink-0">
                        <img
                          src={outfit.top.image}
                          alt={outfit.top.name}
                          className="w-10 h-12 object-cover rounded border-2 border-white shadow-sm"
                        />
                        <img
                          src={outfit.bottom.image}
                          alt={outfit.bottom.name}
                          className="w-10 h-12 object-cover rounded border-2 border-white shadow-sm"
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="text-[9px] font-mono-tag uppercase tracking-wider font-bold text-[#1A1A1A]/60 block">
                          {medals[index] || `#${index + 1}`}
                        </span>
                        <p className="font-serif font-bold text-xs truncate text-[#1A1A1A]">
                          {outfit.title}
                        </p>
                        <p className="text-[10px] text-[#1A1A1A]/60 truncate">
                          {outfit.top.color} + {outfit.bottom.color}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-serif font-bold text-base text-[#1A1A1A]">
                        {outfit.score}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Helper Note */}
            <div className="p-4 bg-white/50 rounded-xl border border-[#1A1A1A]/10 text-[11px] text-[#1A1A1A]/70 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#1A1A1A]/50 shrink-0 mt-0.5" />
              <span>
                FitMatch enforces color balance, style formality alignment, and guarantees strictly valid top + bottom pairs.
              </span>
            </div>
          </div>

          {/* Right Column: Active Hero Outfit Presentation Card */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-[#1A1A1A]/10 shadow-xl overflow-hidden p-6 sm:p-10 space-y-8">
              
              {/* Header: Title, Occasion & Score */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#1A1A1A]/10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#F5F5F0] rounded-full text-[10px] font-mono-tag font-bold uppercase tracking-widest text-[#1A1A1A]">
                      Selection #{selectedOutfitIndex + 1}
                    </span>
                    <span className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-[10px] font-mono-tag font-bold uppercase text-amber-900">
                      {currentOutfit.occasion}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif-display font-bold text-[#1A1A1A] mt-2">
                    {currentOutfit.title}
                  </h2>
                </div>

                <div className="text-right">
                  <div className="text-5xl sm:text-6xl font-serif italic font-bold text-[#1A1A1A] leading-none">
                    {currentOutfit.score}%
                  </div>
                  <div className="text-[10px] font-mono-tag font-bold uppercase tracking-widest text-[#1A1A1A]/50 mt-1">
                    AI Match Score
                  </div>
                </div>
              </div>

              {/* Garment Images Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                
                {/* Top Garment Card */}
                <div className="bg-[#F5F5F0] p-4 rounded-2xl border border-[#1A1A1A]/10 space-y-3">
                  <div className="aspect-[3/4] bg-[#EBEBE6] rounded-xl overflow-hidden relative shadow-inner">
                    <img
                      src={currentOutfit.top.image}
                      alt={currentOutfit.top.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-[9px] font-mono-tag uppercase tracking-wider rounded">
                      Top • {currentOutfit.top.category}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-3 h-3 rounded-full border border-[#1A1A1A]/20"
                          style={{ backgroundColor: currentOutfit.top.hex }}
                        />
                        <span className="text-xs font-bold text-[#1A1A1A]">{currentOutfit.top.color}</span>
                      </div>
                      <span className="text-[10px] font-mono-tag text-[#1A1A1A]/60 capitalize">{currentOutfit.top.style}</span>
                    </div>
                    <p className="font-serif text-sm font-semibold text-[#1A1A1A] truncate mt-0.5">
                      {currentOutfit.top.name}
                    </p>
                    <p className="text-[10px] text-[#1A1A1A]/60">{currentOutfit.top.material} • {currentOutfit.top.fit} Fit</p>
                  </div>
                </div>

                {/* Bottom Garment Card */}
                <div className="bg-[#F5F5F0] p-4 rounded-2xl border border-[#1A1A1A]/10 space-y-3">
                  <div className="aspect-[3/4] bg-[#D6D6CF] rounded-xl overflow-hidden relative shadow-inner">
                    <img
                      src={currentOutfit.bottom.image}
                      alt={currentOutfit.bottom.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-[9px] font-mono-tag uppercase tracking-wider rounded">
                      Bottom • {currentOutfit.bottom.category}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-3 h-3 rounded-full border border-[#1A1A1A]/20"
                          style={{ backgroundColor: currentOutfit.bottom.hex }}
                        />
                        <span className="text-xs font-bold text-[#1A1A1A]">{currentOutfit.bottom.color}</span>
                      </div>
                      <span className="text-[10px] font-mono-tag text-[#1A1A1A]/60 capitalize">{currentOutfit.bottom.style}</span>
                    </div>
                    <p className="font-serif text-sm font-semibold text-[#1A1A1A] truncate mt-0.5">
                      {currentOutfit.bottom.name}
                    </p>
                    <p className="text-[10px] text-[#1A1A1A]/60">{currentOutfit.bottom.material} • {currentOutfit.bottom.fit} Fit</p>
                  </div>
                </div>
              </div>

              {/* Breakdown Scores Bar */}
              <div className="p-4 bg-[#F5F5F0] rounded-2xl border border-[#1A1A1A]/10 grid grid-cols-3 gap-4 text-center">
                <div>
                  <span className="text-[9px] font-mono-tag uppercase tracking-wider text-[#1A1A1A]/50 block">
                    Color Harmony
                  </span>
                  <span className="font-serif text-lg font-bold text-[#1A1A1A]">
                    {currentOutfit.colorHarmonyScore}%
                  </span>
                </div>
                <div className="border-x border-[#1A1A1A]/10">
                  <span className="text-[9px] font-mono-tag uppercase tracking-wider text-[#1A1A1A]/50 block">
                    Style Formality
                  </span>
                  <span className="font-serif text-lg font-bold text-[#1A1A1A]">
                    {currentOutfit.styleCompatibilityScore}%
                  </span>
                </div>
                <div>
                  <span className="text-[9px] font-mono-tag uppercase tracking-wider text-[#1A1A1A]/50 block">
                    Occasion Fit
                  </span>
                  <span className="font-serif text-lg font-bold text-[#1A1A1A]">
                    {currentOutfit.occasionSuitabilityScore}%
                  </span>
                </div>
              </div>

              {/* Visual Color Theory & Harmony Badge */}
              <div className="p-5 bg-white rounded-2xl border border-[#1A1A1A]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-amber-700" />
                    <span className="text-xs font-mono-tag uppercase tracking-wider font-bold text-[#1A1A1A]">
                      Color Theory Analysis
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-[#1A1A1A] text-white rounded-full text-[10px] font-mono-tag font-bold uppercase tracking-wider">
                    {currentOutfit.harmonyType}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg border border-[#1A1A1A]/20 shadow-sm"
                      style={{ backgroundColor: currentOutfit.top.hex }}
                    />
                    <span className="text-xs font-medium text-[#1A1A1A]">{currentOutfit.top.color}</span>
                  </div>
                  <span className="text-sm font-serif text-[#1A1A1A]/40 font-light">+</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg border border-[#1A1A1A]/20 shadow-sm"
                      style={{ backgroundColor: currentOutfit.bottom.hex }}
                    />
                    <span className="text-xs font-medium text-[#1A1A1A]">{currentOutfit.bottom.color}</span>
                  </div>
                </div>
              </div>

              {/* AI Why it Works & Styling Tip */}
              <div className="space-y-4">
                <div className="p-5 bg-[#F5F5F0] rounded-2xl border border-[#1A1A1A]/10 space-y-2">
                  <h4 className="text-xs font-mono-tag uppercase tracking-wider font-bold text-[#1A1A1A] flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Why This Combination Works</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-normal">
                    {currentOutfit.reason}
                  </p>
                </div>

                {currentOutfit.stylingTip && (
                  <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 text-xs text-amber-950 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold uppercase tracking-wider text-[10px] font-mono-tag block">
                        How to Style This Top & Bottom Pair:
                      </span>
                      <span>{currentOutfit.stylingTip}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons: Save, Try Another, Not My Style, Share */}
              <div className="pt-4 border-t border-[#1A1A1A]/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleSave(currentOutfit)}
                    className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                      isCurrentSaved
                        ? 'bg-rose-50 border border-rose-200 text-rose-700'
                        : 'bg-[#1A1A1A] hover:bg-black text-white shadow-md'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isCurrentSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{isCurrentSaved ? 'Saved in My Outfits' : '❤️ Save Outfit'}</span>
                  </button>

                  <button
                    onClick={() => {
                      const nextIdx = (selectedOutfitIndex + 1) % outfits.length;
                      setSelectedOutfitIndex(nextIdx);
                    }}
                    className="px-5 py-3 rounded-full bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#F5F5F0] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>🔄 Try Another</span>
                  </button>

                  <button
                    onClick={() => handleDislike(currentOutfit.id)}
                    className="px-4 py-3 rounded-full bg-white border border-[#1A1A1A]/20 text-[#1A1A1A]/70 hover:text-red-700 hover:border-red-200 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    <span>👎 Not My Style</span>
                  </button>
                </div>

                <button
                  onClick={() => handleShareLook(currentOutfit)}
                  className="p-3 rounded-full bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#F5F5F0] transition-colors"
                  title="Share / Copy Outfit Look"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>
      ) : (
        /* Empty / Insufficient Garments State */
        <div className="bg-white rounded-3xl border border-[#1A1A1A]/10 p-12 text-center space-y-6 max-w-lg mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#1A1A1A] mx-auto">
            <Shirt className="w-8 h-8 text-[#1A1A1A]/50" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
              {wardrobe.length < 2 ? 'Need Tops & Bottoms' : 'No Valid Pairs for This Occasion'}
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
              {wardrobe.length < 2
                ? 'To generate outfits, upload at least 1 top (Shirt or T-Shirt) and 1 bottom (Pants, Trousers, or Shorts).'
                : `No matching combinations found for ${selectedOccasion} (e.g. Formal rejects shorts). Try another occasion or add more versatile garments.`}
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={onOpenUpload}
              className="px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest"
            >
              Upload Clothes Now
            </button>
            <button
              onClick={() => setSelectedOccasion('Everyday / College')}
              className="px-5 py-3 bg-[#F5F5F0] border border-[#1A1A1A]/20 text-[#1A1A1A] rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Switch to Everyday
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
