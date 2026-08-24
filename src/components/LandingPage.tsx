import React, { useMemo } from 'react';
import { 
  Sparkles, 
  Shirt, 
  ArrowRight, 
  Layers, 
  SlidersHorizontal, 
  CheckCircle2, 
  SunMedium, 
  Dice5,
  Camera,
  Plus
} from 'lucide-react';
import { ClothingItem } from '../types';
import { generateOutfits } from '../services/outfitEngine';

interface LandingPageProps {
  onStartWardrobe: () => void;
  onFindOutfit: () => void;
  onOpenUpload: () => void;
  onOpenDailyStylist: () => void;
  onOpenSurpriseMe: () => void;
  wardrobe: ClothingItem[];
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartWardrobe,
  onFindOutfit,
  onOpenUpload,
  onOpenDailyStylist,
  onOpenSurpriseMe,
  wardrobe,
}) => {
  // Compute top real outfit from user's wardrobe if available
  const topUserOutfit = useMemo(() => {
    if (wardrobe.length < 2) return null;
    const generated = generateOutfits(wardrobe, 'Smart Casual');
    return generated.length > 0 ? generated[0] : null;
  }, [wardrobe]);

  const topsCount = wardrobe.filter(w => w.category === 'Shirts' || w.category === 'T-Shirts').length;
  const bottomsCount = wardrobe.filter(w => w.category === 'Pants' || w.category === 'Trousers' || w.category === 'Shorts').length;

  return (
    <div className="space-y-24 py-6 md:py-12">
      {/* Editorial Hero Section */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 text-[#1A1A1A] text-[11px] font-mono-tag uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Sartorial Intelligence & Curated Styling</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-7xl xl:text-8xl font-serif-display tracking-tight text-[#1A1A1A] leading-[1.05]">
                FitMatch <span className="font-editorial italic font-normal text-[#1A1A1A]/80">AI</span>
              </h1>
              <p className="text-xl sm:text-2xl font-serif italic text-[#1A1A1A]/70 font-light max-w-xl">
                “Upload your clothes. Let AI find your perfect outfit.”
              </p>
              <p className="text-sm sm:text-base text-[#1A1A1A]/70 leading-relaxed max-w-xl">
                Photograph your own shirts, tees, pants, trousers, and shorts. Our intelligent fashion engine styles strictly from your personal wardrobe to curate harmonic looks for every occasion.
              </p>
            </div>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-btn-build-wardrobe"
                onClick={onStartWardrobe}
                className="px-8 py-4 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-3 shadow-lg shadow-[#1A1A1A]/10 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>{wardrobe.length > 0 ? `My Wardrobe (${wardrobe.length})` : 'Build My Wardrobe'}</span>
                <Shirt className="w-4 h-4" />
              </button>

              <button
                id="hero-btn-find-outfit"
                onClick={onFindOutfit}
                className="px-8 py-4 bg-white hover:bg-[#F0F0EA] text-[#1A1A1A] border border-[#1A1A1A]/20 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>✨ Find My Perfect Outfit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick feature shortcuts */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenDailyStylist}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-[#EBEBE6] transition-colors cursor-pointer"
              >
                <SunMedium className="w-3.5 h-3.5 text-amber-600" />
                <span>What Should I Wear Today?</span>
              </button>

              <button
                onClick={onOpenSurpriseMe}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-[#EBEBE6] transition-colors cursor-pointer"
              >
                <Dice5 className="w-3.5 h-3.5 text-purple-700" />
                <span>🎲 Surprise Me</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Showcase of User's REAL clothes or Clean Vault Scanner */}
          <div className="lg:col-span-5">
            {topUserOutfit ? (
              /* User has real clothes: Showcase their genuine top combination */
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#1A1A1A]/10 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-start pb-6 border-b border-[#1A1A1A]/10">
                  <div>
                    <span className="text-[10px] font-mono-tag font-bold uppercase tracking-widest px-2.5 py-1 bg-[#F5F5F0] rounded-full text-[#1A1A1A]">
                      Your Wardrobe Match
                    </span>
                    <h3 className="font-serif text-2xl font-bold mt-2 text-[#1A1A1A]">
                      {topUserOutfit.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-serif italic font-bold text-[#1A1A1A]">
                      {topUserOutfit.matchScore}%
                    </div>
                    <div className="text-[9px] font-mono-tag font-bold uppercase tracking-widest text-[#1A1A1A]/50">
                      Harmony Score
                    </div>
                  </div>
                </div>

                <div className="py-6 grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="aspect-[3/4] bg-[#EBEBE6] rounded-lg overflow-hidden relative shadow-inner group">
                      <img
                        src={topUserOutfit.top.image}
                        alt={topUserOutfit.top.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-[9px] font-mono-tag uppercase tracking-wider rounded">
                        Top
                      </span>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-[#1A1A1A] truncate">{topUserOutfit.top.name}</p>
                      <p className="text-[10px] text-[#1A1A1A]/60 uppercase tracking-widest font-mono-tag">{topUserOutfit.top.color}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="aspect-[3/4] bg-[#D6D6CF] rounded-lg overflow-hidden relative shadow-inner group">
                      <img
                        src={topUserOutfit.bottom.image}
                        alt={topUserOutfit.bottom.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-[9px] font-mono-tag uppercase tracking-wider rounded">
                        Bottom
                      </span>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-[#1A1A1A] truncate">{topUserOutfit.bottom.name}</p>
                      <p className="text-[10px] text-[#1A1A1A]/60 uppercase tracking-widest font-mono-tag">{topUserOutfit.bottom.color}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#F5F5F0] rounded-xl border border-[#1A1A1A]/5 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono-tag uppercase tracking-widest font-bold text-[#1A1A1A]">
                    <SlidersHorizontal className="w-3 h-3 text-[#1A1A1A]" />
                    <span>Styling Advice</span>
                  </div>
                  <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-normal">
                    {topUserOutfit.stylingTip}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                  <div className="flex gap-1.5 flex-wrap">
                    {topUserOutfit.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 bg-white border border-[#1A1A1A]/15 rounded-full text-[9px] font-mono-tag font-bold uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={onFindOutfit}
                    className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline flex items-center gap-1"
                  >
                    <span>View Ranked Pairs</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ) : (
              /* Empty Wardrobe: Clean scanner and quick upload launchpad */
              <div className="bg-white p-8 rounded-3xl border border-[#1A1A1A]/10 shadow-xl relative space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono-tag uppercase tracking-widest font-bold text-[#1A1A1A]/60">
                      Personal Wardrobe Vault
                    </span>
                  </div>
                  <span className="text-[10px] font-mono-tag bg-[#F5F5F0] px-2.5 py-1 rounded-full font-bold text-[#1A1A1A]">
                    {wardrobe.length} Pieces Stored
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-3xl font-bold text-[#1A1A1A] leading-snug">
                    {wardrobe.length === 0 ? 'Your Wardrobe is Ready' : 'Add Tops or Bottoms'}
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                    {wardrobe.length === 0
                      ? 'Upload photos or take live camera snaps of your own clothes. FitMatch AI will exclusively pair and style the items in your collection.'
                      : `You currently have ${topsCount} top(s) and ${bottomsCount} bottom(s). Add at least 1 top and 1 bottom to unlock AI pairing.`}
                  </p>
                </div>

                {/* Quick Upload Action Buttons */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={onOpenUpload}
                    className="w-full py-4 bg-[#1A1A1A] hover:bg-black text-white rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-amber-400" />
                    <span>Upload or Snap Your Clothes</span>
                  </button>

                  <button
                    onClick={onStartWardrobe}
                    className="w-full py-3 bg-[#F5F5F0] hover:bg-[#EBEBE6] text-[#1A1A1A] border border-[#1A1A1A]/10 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Shirt className="w-3.5 h-3.5" />
                    <span>Open Wardrobe Vault</span>
                  </button>
                </div>

                {/* Features checklist */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#1A1A1A]/10 text-[11px] text-[#1A1A1A]/70 font-mono-tag">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Camera & Photo Scan</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>100% Wardrobe Exclusive</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Color Harmony AI</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Occasion Matching</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works 3-Step Process */}
      <section className="py-12 border-y border-[#1A1A1A]/10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-mono-tag uppercase tracking-[0.25em] text-[#1A1A1A]/60 font-bold">
            The FitMatch Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-display font-bold text-[#1A1A1A]">
            How Intelligent Styling Works
          </h2>
          <p className="text-sm text-[#1A1A1A]/70 leading-relaxed">
            A seamless three-step journey transforming your personal wardrobe into curated runway-grade looks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white p-8 rounded-2xl border border-[#1A1A1A]/10 space-y-4 hover:shadow-md transition-shadow relative">
            <span className="text-5xl font-serif italic text-[#1A1A1A]/20 font-bold block">
              01
            </span>
            <div className="w-12 h-12 rounded-xl bg-[#F5F5F0] flex items-center justify-center text-[#1A1A1A]">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
              Photograph & Upload
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
              Snap or drag photos of your tops (shirts, tees) and bottoms (pants, trousers, shorts). Multi-image upload and live camera supported.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-8 rounded-2xl border border-[#1A1A1A]/10 space-y-4 hover:shadow-md transition-shadow relative">
            <span className="text-5xl font-serif italic text-[#1A1A1A]/20 font-bold block">
              02
            </span>
            <div className="w-12 h-12 rounded-xl bg-[#F5F5F0] flex items-center justify-center text-[#1A1A1A]">
              <Sparkles className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
              AI Garment Analysis
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
              AI automatically detects primary & secondary color shades, pattern structure, fabric texture, style formality, and fit profile.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-8 rounded-2xl border border-[#1A1A1A]/10 space-y-4 hover:shadow-md transition-shadow relative">
            <span className="text-5xl font-serif italic text-[#1A1A1A]/20 font-bold block">
              03
            </span>
            <div className="w-12 h-12 rounded-xl bg-[#F5F5F0] flex items-center justify-center text-[#1A1A1A]">
              <Layers className="w-6 h-6 text-purple-700" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
              Ranked Match Curation
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
              Select your occasion (Formal, Casual, Date, Party, Summer, Winter) to generate the Top 5 ranked outfit combinations with compatibility scores.
            </p>
          </div>
        </div>
      </section>

      {/* Wardrobe Categories Preview Grid */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-[10px] font-mono-tag uppercase tracking-[0.2em] text-[#1A1A1A]/60 font-bold">
              Organized Taxonomy
            </span>
            <h2 className="text-3xl font-serif-display font-bold text-[#1A1A1A] mt-1">
              5 Dedicated Wardrobe Categories
            </h2>
          </div>
          <button
            onClick={onOpenUpload}
            className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Add Garments Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { name: 'Shirts', emoji: '👕', desc: 'Oxford, linen, camp collar, and polo button-downs', count: wardrobe.filter(w => w.category === 'Shirts').length },
            { name: 'T-Shirts', emoji: '👚', desc: 'Heavyweight tees, Breton stripes, and drop-shoulders', count: wardrobe.filter(w => w.category === 'T-Shirts').length },
            { name: 'Pants', emoji: '👖', desc: 'Selvedge denim, stretch chinos, and casual cottons', count: wardrobe.filter(w => w.category === 'Pants').length },
            { name: 'Trousers', emoji: '👔', desc: 'Pleated dress trousers, wool sharkskin, and sartorial cuts', count: wardrobe.filter(w => w.category === 'Trousers').length },
            { name: 'Shorts', emoji: '🩳', desc: 'Linen Bermuda shorts, tailored chinos, and athletic sweatshorts', count: wardrobe.filter(w => w.category === 'Shorts').length },
          ].map((cat) => (
            <div
              key={cat.name}
              onClick={onStartWardrobe}
              className="bg-white p-5 rounded-xl border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="text-3xl mb-3">{cat.emoji}</div>
                <h4 className="font-serif font-bold text-lg text-[#1A1A1A] group-hover:underline">
                  {cat.name}
                </h4>
                <p className="text-[11px] text-[#1A1A1A]/60 mt-1 leading-snug">
                  {cat.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#1A1A1A]/5 flex justify-between items-center text-[10px] font-mono-tag font-bold uppercase text-[#1A1A1A]/70">
                <span>{cat.count} in Wardrobe</span>
                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="bg-[#1A1A1A] text-white p-8 sm:p-14 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-6">
          <span className="text-[10px] font-mono-tag uppercase tracking-[0.25em] text-white/60 font-bold">
            Curate Your Signature Style
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-display font-bold leading-tight">
            Stop guessing what to wear. Let AI harmonize your wardrobe.
          </h2>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            Join thousands curating high-confidence outfits with exact match ratings, color balance tags, and personalized daily recommendations.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onStartWardrobe}
              className="px-8 py-4 bg-white hover:bg-[#F0F0EA] text-[#1A1A1A] rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Open Wardrobe Dashboard
            </button>
            <button
              onClick={onFindOutfit}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              ✨ Generate Combinations
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
