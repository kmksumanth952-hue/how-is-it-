import React, { useState, useEffect } from 'react';
import { 
  X, 
  Dice5, 
  Sparkles, 
  Heart, 
  RotateCcw, 
  CheckCircle2, 
  Palette 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ClothingItem, Outfit } from '../types';
import { generateSurpriseOutfit } from '../services/outfitEngine';

interface SurpriseMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  wardrobe: ClothingItem[];
  onSaveOutfit: (outfit: Outfit) => void;
}

export const SurpriseMeModal: React.FC<SurpriseMeModalProps> = ({
  isOpen,
  onClose,
  wardrobe,
  onSaveOutfit,
}) => {
  const [surpriseOutfit, setSurpriseOutfit] = useState<Outfit | null>(null);
  const [isRolling, setIsRolling] = useState<boolean>(false);

  const rollDice = () => {
    setIsRolling(true);
    setTimeout(() => {
      const outfit = generateSurpriseOutfit(wardrobe);
      setSurpriseOutfit(outfit);
      setIsRolling(false);
      if (outfit) {
        confetti({ particleCount: 30, spread: 45, origin: { y: 0.6 } });
      }
    }, 600);
  };

  useEffect(() => {
    if (isOpen) {
      rollDice();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#F5F5F0] w-full max-w-xl rounded-2xl border border-[#1A1A1A]/20 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-800">
              <Dice5 className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[9px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/60 font-bold">
                Spontaneous Style Engine
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                🎲 Surprise Me Look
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

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 text-center">
          {isRolling ? (
            <div className="py-16 space-y-4">
              <Dice5 className="w-12 h-12 text-purple-600 animate-spin mx-auto" />
              <p className="font-serif italic text-lg text-[#1A1A1A]">
                Rolling chromatic combinations from your wardrobe...
              </p>
            </div>
          ) : surpriseOutfit ? (
            <div className="space-y-6">
              <div>
                <span className="px-3 py-1 bg-purple-100 text-purple-900 rounded-full text-[10px] font-mono-tag font-bold uppercase">
                  {surpriseOutfit.occasion} • {surpriseOutfit.harmonyType}
                </span>
                <h3 className="text-3xl font-serif font-bold text-[#1A1A1A] mt-2">
                  {surpriseOutfit.title}
                </h3>
                <p className="text-xs text-[#1A1A1A]/60 font-mono-tag mt-1">
                  AI Compatibility Score: <span className="font-bold text-[#1A1A1A]">{surpriseOutfit.score}%</span>
                </p>
              </div>

              {/* Side-by-Side Garment Pair */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 text-center space-y-2 shadow-sm">
                  <div className="aspect-[3/4] bg-[#EBEBE6] rounded-lg overflow-hidden">
                    <img
                      src={surpriseOutfit.top.image}
                      alt={surpriseOutfit.top.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-serif font-bold text-xs truncate">{surpriseOutfit.top.name}</p>
                  <p className="text-[10px] text-[#1A1A1A]/60 font-mono-tag uppercase">{surpriseOutfit.top.color}</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#1A1A1A]/10 text-center space-y-2 shadow-sm">
                  <div className="aspect-[3/4] bg-[#D6D6CF] rounded-lg overflow-hidden">
                    <img
                      src={surpriseOutfit.bottom.image}
                      alt={surpriseOutfit.bottom.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-serif font-bold text-xs truncate">{surpriseOutfit.bottom.name}</p>
                  <p className="text-[10px] text-[#1A1A1A]/60 font-mono-tag uppercase">{surpriseOutfit.bottom.color}</p>
                </div>
              </div>

              {/* AI Why it works */}
              <div className="p-4 bg-white rounded-xl border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/80 leading-relaxed text-left">
                <span className="font-bold uppercase text-[9px] font-mono-tag block text-[#1A1A1A] mb-1">
                  Why this surprise works:
                </span>
                {surpriseOutfit.reason}
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  onClick={rollDice}
                  className="px-5 py-2.5 rounded-full border border-[#1A1A1A]/20 bg-white hover:bg-[#F5F5F0] text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Roll Again</span>
                </button>

                <button
                  onClick={() => {
                    onSaveOutfit(surpriseOutfit);
                    confetti({ particleCount: 30, spread: 45 });
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-black transition-all shadow-md"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Save This Look</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-8 space-y-4">
              <p className="text-sm text-[#1A1A1A]/70">
                You need at least 1 top and 1 bottom in your wardrobe to roll a surprise look.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
