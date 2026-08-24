import React, { useState } from 'react';
import { 
  X, 
  SunMedium, 
  Sparkles, 
  CloudSun, 
  Thermometer, 
  Compass, 
  Check, 
  Heart, 
  ArrowRight,
  CloudRain,
  Snowflake,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ClothingItem, DailyStylistQuery, Occasion, Outfit } from '../types';
import { generateOutfits } from '../services/outfitEngine';

interface DailyStylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wardrobe: ClothingItem[];
  onSaveOutfit: (outfit: Outfit) => void;
}

export const DailyStylistModal: React.FC<DailyStylistModalProps> = ({
  isOpen,
  onClose,
  wardrobe,
  onSaveOutfit,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 'result'>(1);
  const [destination, setDestination] = useState<string>('Work & Office Meeting');
  const [weather, setWeather] = useState<DailyStylistQuery['weather']>('Mild & Pleasant');
  const [vibe, setVibe] = useState<DailyStylistQuery['vibe']>('Sharp & Polished');
  const [recommendedOutfit, setRecommendedOutfit] = useState<Outfit | null>(null);

  if (!isOpen) return null;

  const destinations = [
    { label: 'Work & Office Meeting', icon: '💼', occasion: 'Smart Casual' as Occasion },
    { label: 'College & Classes', icon: '🎓', occasion: 'Everyday / College' as Occasion },
    { label: 'Weekend Brunch & Stroll', icon: '☕', occasion: 'Casual' as Occasion },
    { label: 'Evening Dinner / Date', icon: '🍷', occasion: 'Date' as Occasion },
    { label: 'Late Night Social / Party', icon: '🍸', occasion: 'Party' as Occasion },
    { label: 'Formal Gala / Event', icon: '🎩', occasion: 'Formal' as Occasion },
  ];

  const weatherOptions: { label: DailyStylistQuery['weather']; icon: React.ReactNode; desc: string; occasionMap?: Occasion }[] = [
    { label: 'Hot & Sunny', icon: <Flame className="w-5 h-5 text-amber-500" />, desc: '28°C+ / High heat, lightweight linen & breathable cottons', occasionMap: 'Summer' },
    { label: 'Mild & Pleasant', icon: <SunMedium className="w-5 h-5 text-amber-600" />, desc: '20-25°C / Ideal comfort, versatile layers' },
    { label: 'Cool & Breezy', icon: <CloudSun className="w-5 h-5 text-sky-600" />, desc: '14-19°C / Crisp air, overshirts & trousers' },
    { label: 'Cold', icon: <Snowflake className="w-5 h-5 text-indigo-500" />, desc: '<12°C / Heavy wool trousers, thick cottons & layering', occasionMap: 'Winter' },
    { label: 'Rainy', icon: <CloudRain className="w-5 h-5 text-slate-600" />, desc: 'Moisture, dark pants & structured footwear' },
  ];

  const vibes: { label: DailyStylistQuery['vibe']; desc: string }[] = [
    { label: 'Sharp & Polished', desc: 'Sartorial confidence, crisp collars, refined tailoring' },
    { label: 'Relaxed Casual', desc: 'Effortless drape, comfortable fit, understated cool' },
    { label: 'Effortless Minimalist', desc: 'Clean lines, neutral palette, no visual clutter' },
    { label: 'Streetwear Vibe', desc: 'Contemporary boxy silhouettes and textured contrast' },
  ];

  const handleGenerateDaily = () => {
    // Map destination and weather to optimal occasion
    let targetOccasion: Occasion = 'Smart Casual';
    if (weather === 'Hot & Sunny') targetOccasion = 'Summer';
    else if (weather === 'Cold') targetOccasion = 'Winter';
    else {
      const matchDest = destinations.find(d => d.label === destination);
      if (matchDest) targetOccasion = matchDest.occasion;
    }

    const possible = generateOutfits(wardrobe, targetOccasion);
    if (possible.length > 0) {
      setRecommendedOutfit(possible[0]);
    } else {
      // Fallback to general Everyday
      const fallback = generateOutfits(wardrobe, 'Everyday / College');
      setRecommendedOutfit(fallback[0] || null);
    }
    setStep('result');
  };

  const handleSaveResult = () => {
    if (recommendedOutfit) {
      onSaveOutfit(recommendedOutfit);
      confetti({ particleCount: 35, spread: 50 });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#F5F5F0] w-full max-w-2xl rounded-2xl border border-[#1A1A1A]/20 shadow-2xl overflow-hidden my-8 flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
              <SunMedium className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[9px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/60 font-bold">
                Daily Stylist Concierge
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                What Should I Wear Today?
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#F5F5F0] text-[#1A1A1A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Wizard */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
                  Step 1 of 3
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  Where are you heading today?
                </h4>
                <p className="text-xs text-[#1A1A1A]/70">
                  Select your primary destination to establish dress code boundaries.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {destinations.map(d => (
                  <button
                    key={d.label}
                    onClick={() => setDestination(d.label)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                      destination === d.label
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30'
                    }`}
                  >
                    <span className="text-2xl">{d.icon}</span>
                    <span className="font-bold text-xs">{d.label}</span>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-black transition-all"
                >
                  <span>Next: Weather</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
                  Step 2 of 3
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  What's the weather & climate?
                </h4>
                <p className="text-xs text-[#1A1A1A]/70">
                  AI will factor thermal comfort and fabric weights (linen vs wool vs twill).
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {weatherOptions.map(w => (
                  <button
                    key={w.label}
                    onClick={() => setWeather(w.label)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                      weather === w.label
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30'
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-[#F5F5F0] text-[#1A1A1A] shrink-0">
                      {w.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-xs">{w.label}</p>
                      <p className={`text-[11px] truncate ${weather === w.label ? 'text-white/70' : 'text-[#1A1A1A]/60'}`}>
                        {w.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-full border border-[#1A1A1A]/20 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-black transition-all"
                >
                  <span>Next: Style Vibe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
                  Step 3 of 3
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  What's your desired energy today?
                </h4>
                <p className="text-xs text-[#1A1A1A]/70">
                  Select your aesthetic mood.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {vibes.map(v => (
                  <button
                    key={v.label}
                    onClick={() => setVibe(v.label)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      vibe === v.label
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30'
                    }`}
                  >
                    <p className="font-bold text-xs">{v.label}</p>
                    <p className={`text-[11px] mt-1 leading-snug ${vibe === v.label ? 'text-white/70' : 'text-[#1A1A1A]/60'}`}>
                      {v.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-full border border-[#1A1A1A]/20 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
                >
                  Back
                </button>
                <button
                  onClick={handleGenerateDaily}
                  className="px-8 py-3.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-black shadow-lg transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Reveal Today's Outfit</span>
                </button>
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="space-y-6">
              {recommendedOutfit ? (
                <>
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-mono-tag uppercase tracking-widest px-3 py-1 bg-amber-100 text-amber-900 rounded-full font-bold">
                      Curated For {destination} • {weather}
                    </span>
                    <h4 className="font-serif text-3xl font-bold text-[#1A1A1A] mt-2">
                      {recommendedOutfit.title}
                    </h4>
                    <p className="text-xs text-[#1A1A1A]/60">
                      Match Score: <span className="font-bold text-[#1A1A1A]">{recommendedOutfit.score}%</span> • Harmony: {recommendedOutfit.harmonyType}
                    </p>
                  </div>

                  {/* Top & Bottom images */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 text-center space-y-2">
                      <img
                        src={recommendedOutfit.top.image}
                        alt={recommendedOutfit.top.name}
                        className="w-full h-44 object-cover rounded-lg"
                      />
                      <p className="text-xs font-bold text-[#1A1A1A] truncate">{recommendedOutfit.top.name}</p>
                      <p className="text-[10px] text-[#1A1A1A]/60 font-mono-tag">{recommendedOutfit.top.color} • {recommendedOutfit.top.category}</p>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 text-center space-y-2">
                      <img
                        src={recommendedOutfit.bottom.image}
                        alt={recommendedOutfit.bottom.name}
                        className="w-full h-44 object-cover rounded-lg"
                      />
                      <p className="text-xs font-bold text-[#1A1A1A] truncate">{recommendedOutfit.bottom.name}</p>
                      <p className="text-[10px] text-[#1A1A1A]/60 font-mono-tag">{recommendedOutfit.bottom.color} • {recommendedOutfit.bottom.category}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/80 leading-relaxed">
                    <span className="font-bold uppercase text-[9px] font-mono-tag block text-[#1A1A1A] mb-1">
                      Stylist Reasoning:
                    </span>
                    {recommendedOutfit.reason}
                  </div>

                  {recommendedOutfit.stylingTip && (
                    <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                      <span className="font-bold block">💡 Daily Tip:</span>
                      {recommendedOutfit.stylingTip}
                    </div>
                  )}

                  <div className="pt-2 flex justify-between gap-3">
                    <button
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-full border border-[#1A1A1A]/20 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
                    >
                      Re-calibrate
                    </button>
                    <button
                      onClick={handleSaveResult}
                      className="px-7 py-3 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-black shadow-md"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Wear & Save This Look</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <p className="text-sm text-[#1A1A1A]/70">
                    Not enough items in your wardrobe to fulfill this specific climate & event combo.
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-2.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Try Another Selection
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
