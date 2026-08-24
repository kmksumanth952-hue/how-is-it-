import React from 'react';
import { X, Palette, Sparkles, Check, ArrowRight } from 'lucide-react';

interface ColorGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ColorGuideModal: React.FC<ColorGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const colorRules = [
    {
      title: 'High-Contrast Anchoring',
      tag: 'Strong contrast • ~98% Score',
      desc: 'Pairing a bright/light top (Oxford White, Ivory, Cream) with a deep dark bottom (Midnight Navy, Charcoal, Black) creates maximum sartorial visual clarity. The eye naturally balances the silhouette.',
      palette: ['#F7F7F2', '#1B263B'],
      labels: ['Oxford White', 'Midnight Navy'],
    },
    {
      title: 'The French Riviera Standard',
      tag: 'Excellent color combination • ~97% Score',
      desc: 'Cool maritime Navy paired with warm organic Earth tones (Beige, Sand, Camel, Oatmeal). This balances cool undertones with warm natural fibers for effortless polish.',
      palette: ['#1B263B', '#D7C4B7'],
      labels: ['Deep Navy', 'Warm Beige'],
    },
    {
      title: 'Neutral Tone-on-Tone (Earthy)',
      tag: 'Neutral combination • ~94% Score',
      desc: 'Combining Sage/Olive Green with warm Khaki, Stone, or Ecru. Organic and understated, this palette looks premium without loud saturation.',
      palette: ['#5B6E5A', '#E3DAC9'],
      labels: ['Sage Olive', 'Oatmeal Khaki'],
    },
    {
      title: 'Warm Terracotta Accent',
      tag: 'Complementary Accent • ~94% Score',
      desc: 'Rich sun-faded Terracotta or Rust worn with grounding Charcoal, Denim, or Crisp White. Warm colors draw focus to the torso while neutrals anchor the lower half.',
      palette: ['#C86D51', '#2B3A4A'],
      labels: ['Terracotta Rust', 'Selvedge Indigo'],
    },
    {
      title: 'Sleek Urban Monochromatic',
      tag: 'Similar tones • ~90% Score',
      desc: 'Full black or charcoal silhouette. When wearing monochrome, varying fabric textures (e.g. smooth poplin shirt with textured wool trousers) prevents the outfit from looking flat.',
      palette: ['#1E1E20', '#2F3136'],
      labels: ['Matte Black', 'Charcoal Wool'],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#F5F5F0] w-full max-w-3xl rounded-2xl border border-[#1A1A1A]/20 shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#1A1A1A]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-900">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[9px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/60 font-bold">
                Editorial Styling Theory
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                Color Harmony & Matching Rules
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

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-xs text-[#1A1A1A]/80 leading-relaxed max-w-xl">
            FitMatch AI evaluates every piece against classical chromatic rules and modern runway standards. Here is how our color engine ranks harmony:
          </p>

          <div className="space-y-4">
            {colorRules.map((rule) => (
              <div
                key={rule.title}
                className="bg-white p-5 rounded-2xl border border-[#1A1A1A]/10 space-y-3 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-serif font-bold text-lg text-[#1A1A1A]">
                    {rule.title}
                  </h4>
                  <span className="px-3 py-1 bg-[#F5F5F0] rounded-full text-[9px] font-mono-tag uppercase font-bold text-[#1A1A1A] self-start sm:self-auto">
                    {rule.tag}
                  </span>
                </div>

                <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                  {rule.desc}
                </p>

                {/* Swatches Pair */}
                <div className="pt-2 flex items-center gap-3">
                  <div className="flex items-center gap-2 p-2 bg-[#F5F5F0] rounded-xl border border-[#1A1A1A]/5">
                    <div
                      className="w-5 h-5 rounded-full border border-black/15 shadow-sm"
                      style={{ backgroundColor: rule.palette[0] }}
                    />
                    <span className="text-[11px] font-bold text-[#1A1A1A]">{rule.labels[0]}</span>
                  </div>

                  <span className="text-xs font-serif text-[#1A1A1A]/40 font-light">+</span>

                  <div className="flex items-center gap-2 p-2 bg-[#F5F5F0] rounded-xl border border-[#1A1A1A]/5">
                    <div
                      className="w-5 h-5 rounded-full border border-black/15 shadow-sm"
                      style={{ backgroundColor: rule.palette[1] }}
                    />
                    <span className="text-[11px] font-bold text-[#1A1A1A]">{rule.labels[1]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-1">
            <span className="font-bold uppercase tracking-wider text-[10px] font-mono-tag block">
              The 60-30-10 Rule in FitMatch AI:
            </span>
            <p>
              60% dominant base tone (bottoms/main garment), 30% secondary harmony (shirt/outerwear), and 10% contrast or metallic accent (footwear, watch, leather belt).
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-white border-t border-[#1A1A1A]/10 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black transition-all"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
};
