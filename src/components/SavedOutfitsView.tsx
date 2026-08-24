import React, { useState } from 'react';
import { 
  Heart, 
  Trash2, 
  Sparkles, 
  Calendar, 
  Share2, 
  ArrowRight, 
  SlidersHorizontal,
  CheckCircle2
} from 'lucide-react';
import { Occasion, Outfit } from '../types';

interface SavedOutfitsViewProps {
  savedOutfits: Outfit[];
  onRemoveSaved: (outfitId: string) => void;
  onNavigateToFind: () => void;
}

export const SavedOutfitsView: React.FC<SavedOutfitsViewProps> = ({
  savedOutfits,
  onRemoveSaved,
  onNavigateToFind,
}) => {
  const [selectedFilterOccasion, setSelectedFilterOccasion] = useState<string>('All');
  const [wornTodayId, setWornTodayId] = useState<string | null>(null);

  const occasions = ['All', 'Everyday / College', 'Smart Casual', 'Date', 'Casual', 'Formal', 'Party', 'Summer', 'Winter'];

  const filtered = savedOutfits.filter(o => 
    selectedFilterOccasion === 'All' || o.occasion === selectedFilterOccasion
  );

  return (
    <div className="space-y-10 pb-20">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-6 border-b border-[#1A1A1A]/10">
        <div>
          <span className="text-[10px] font-mono-tag uppercase tracking-[0.25em] text-[#1A1A1A]/60 font-bold">
            Curated Lookbook
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif-display font-bold text-[#1A1A1A] mt-1">
            My Saved Outfits
          </h1>
          <p className="text-xs text-[#1A1A1A]/70 mt-1 max-w-md">
            Your personal archive of AI-matched combinations ready for any calendar event.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateToFind}
            className="px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Generate New Looks</span>
          </button>
        </div>
      </div>

      {/* Occasion Filter Tabs */}
      {savedOutfits.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {occasions.map(occ => (
            <button
              key={occ}
              onClick={() => setSelectedFilterOccasion(occ)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedFilterOccasion === occ
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#EBEBE6]'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      )}

      {/* Saved Outfits Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((outfit) => {
            const isWorn = wornTodayId === outfit.id;
            return (
              <div
                key={outfit.id}
                className="bg-white rounded-2xl border border-[#1A1A1A]/10 p-6 space-y-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#F5F5F0] rounded-full text-[9px] font-mono-tag font-bold uppercase tracking-wider text-[#1A1A1A]">
                        {outfit.occasion}
                      </span>
                      {isWorn && (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[9px] font-mono-tag font-bold uppercase flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Worn Today
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif font-bold text-xl text-[#1A1A1A] mt-2">
                      {outfit.title}
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className="font-serif italic font-bold text-2xl text-[#1A1A1A]">
                      {outfit.score}%
                    </span>
                    <span className="text-[8px] font-mono-tag uppercase text-[#1A1A1A]/50 block">
                      Match
                    </span>
                  </div>
                </div>

                {/* Garments Visual Side-by-Side */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <div className="aspect-[3/4] bg-[#EBEBE6] rounded-xl overflow-hidden relative shadow-inner">
                      <img
                        src={outfit.top.image}
                        alt={outfit.top.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      <div
                        className="w-2 h-2 rounded-full border border-black/10"
                        style={{ backgroundColor: outfit.top.hex }}
                      />
                      <span className="font-bold truncate">{outfit.top.color}</span>
                    </div>
                    <p className="text-[9px] text-[#1A1A1A]/60 truncate font-mono-tag uppercase">{outfit.top.category}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="aspect-[3/4] bg-[#D6D6CF] rounded-xl overflow-hidden relative shadow-inner">
                      <img
                        src={outfit.bottom.image}
                        alt={outfit.bottom.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      <div
                        className="w-2 h-2 rounded-full border border-black/10"
                        style={{ backgroundColor: outfit.bottom.hex }}
                      />
                      <span className="font-bold truncate">{outfit.bottom.color}</span>
                    </div>
                    <p className="text-[9px] text-[#1A1A1A]/60 truncate font-mono-tag uppercase">{outfit.bottom.category}</p>
                  </div>
                </div>

                {/* Why it works snippet */}
                <div className="p-3.5 bg-[#F5F5F0] rounded-xl text-xs text-[#1A1A1A]/80 leading-relaxed font-normal">
                  <span className="font-bold text-[9px] font-mono-tag uppercase tracking-wider block text-[#1A1A1A] mb-1">
                    AI Harmony:
                  </span>
                  {outfit.reason}
                </div>

                {/* Footer buttons */}
                <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                  <button
                    onClick={() => setWornTodayId(isWorn ? null : outfit.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono-tag font-bold uppercase tracking-wider transition-all ${
                      isWorn
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#F5F5F0]'
                    }`}
                  >
                    {isWorn ? 'Worn Today ✓' : 'Wear This Today'}
                  </button>

                  <button
                    onClick={() => onRemoveSaved(outfit.id)}
                    className="text-red-500 hover:text-red-700 p-2 text-xs font-mono-tag flex items-center gap-1"
                    title="Remove from Saved"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* Empty Saved Outfits State */
        <div className="bg-white rounded-3xl border border-[#1A1A1A]/10 p-12 text-center space-y-5 max-w-md mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
              No Saved Outfits Yet
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
              When you find a combination you love in the outfit generator, click “❤️ Save Outfit” to curate your digital lookbook.
            </p>
          </div>
          <button
            onClick={onNavigateToFind}
            className="px-6 py-3 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black transition-all"
          >
            Find Outfits Now
          </button>
        </div>
      )}
    </div>
  );
};
