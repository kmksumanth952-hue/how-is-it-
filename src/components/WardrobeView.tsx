import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Search, 
  Sparkles, 
  SlidersHorizontal, 
  Layers, 
  Eye, 
  Filter, 
  Info,
  RotateCcw,
  CheckCircle2,
  Tag,
  Share2
} from 'lucide-react';
import { Category, ClothingItem, StyleType } from '../types';

interface WardrobeViewProps {
  wardrobe: ClothingItem[];
  onDeleteItem: (id: string) => void;
  onOpenUpload: (category?: Category) => void;
  onFindOutfitWithItem: (itemId: string) => void;
  onClearWardrobe?: () => void;
}

export const WardrobeView: React.FC<WardrobeViewProps> = ({
  wardrobe,
  onDeleteItem,
  onOpenUpload,
  onFindOutfitWithItem,
  onClearWardrobe,
}) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<StyleType | 'All'>('All');
  const [inspectedItem, setInspectedItem] = useState<ClothingItem | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const categories: (Category | 'All')[] = ['All', 'Shirts', 'T-Shirts', 'Pants', 'Trousers', 'Shorts'];

  // Filtered items
  const filteredWardrobe = wardrobe.filter(item => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesStyle = selectedStyle === 'All' || item.style === selectedStyle;
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCat && matchesStyle && matchesSearch;
  });

  const topsCount = wardrobe.filter(i => i.category === 'Shirts' || i.category === 'T-Shirts').length;
  const bottomsCount = wardrobe.filter(i => i.category === 'Pants' || i.category === 'Trousers' || i.category === 'Shorts').length;
  const possibleCombos = topsCount * bottomsCount;

  return (
    <div className="space-y-10 pb-16">
      {/* Top Header & Wardrobe Metrics */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-[#1A1A1A]/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono-tag uppercase tracking-[0.25em] text-[#1A1A1A]/60 font-bold">
              Wardrobe Archive
            </span>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-full text-[9px] font-mono-tag font-bold uppercase">
              100% Wardrobe Exclusive
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif-display font-bold text-[#1A1A1A] mt-1">
            My Wardrobe
          </h1>
          <p className="text-xs text-[#1A1A1A]/70 mt-1 max-w-md">
            Your personal garment vault. FitMatch AI styles and harmonizes strictly using the real items saved here.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Summary Pills */}
          <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#1A1A1A]/10 text-[11px] font-mono-tag">
            <span className="text-[#1A1A1A]/50">Tops:</span>
            <span className="font-bold text-[#1A1A1A]">{topsCount}</span>
            <span className="text-[#1A1A1A]/20">|</span>
            <span className="text-[#1A1A1A]/50">Bottoms:</span>
            <span className="font-bold text-[#1A1A1A]">{bottomsCount}</span>
            <span className="text-[#1A1A1A]/20">|</span>
            <span className="text-[#1A1A1A]/50">Combos:</span>
            <span className="font-bold text-amber-700">{possibleCombos}</span>
          </div>

          <button
            onClick={() => onOpenUpload(activeCategory !== 'All' ? activeCategory : 'Shirts')}
            className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Item</span>
          </button>

          {onClearWardrobe && wardrobe.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              title="Clear all items from wardrobe"
              className="p-2.5 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Clear Confirmation Prompt */}
      {showClearConfirm && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-red-900">
            <span className="font-bold">Clear all {wardrobe.length} items from wardrobe?</span> You can upload your own photos and camera snaps to build a 100% personalized collection.
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowClearConfirm(false)}
              className="px-3.5 py-1.5 rounded-full bg-white border border-red-200 text-xs font-bold text-red-800 hover:bg-red-100"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setShowClearConfirm(false);
                onClearWardrobe?.();
              }}
              className="px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider"
            >
              Confirm Clear
            </button>
          </div>
        </div>
      )}

      {/* Category Tabs & Search / Filter Controls */}
      <div className="space-y-4">
        {/* Category Tabs */}
        <div className="flex items-center justify-between overflow-x-auto pb-2 border-b border-[#1A1A1A]/10 gap-6">
          <div className="flex gap-4 sm:gap-8 uppercase text-[10px] font-bold tracking-widest shrink-0">
            {categories.map((cat) => {
              const count = cat === 'All' ? wardrobe.length : wardrobe.filter(w => w.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`pb-3 transition-all relative whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'text-[#1A1A1A] font-extrabold'
                      : 'text-[#1A1A1A]/40 hover:text-[#1A1A1A]/80'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="ml-1 text-[9px] opacity-70">({count})</span>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1A1A1A] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-[10px] font-mono-tag text-[#1A1A1A]/60 hidden lg:block uppercase tracking-wider">
            Showing {filteredWardrobe.length} of {wardrobe.length} Pieces
          </div>
        </div>

        {/* Search Bar & Style Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-1">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" />
            <input
              type="text"
              placeholder="Search by color, pattern, fabric..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#1A1A1A]/10 rounded-full text-xs text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 outline-none focus:border-[#1A1A1A] transition-colors"
            />
          </div>

          {/* Style Filter pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-[10px] font-mono-tag uppercase text-[#1A1A1A]/50 mr-1 shrink-0">Style:</span>
            {(['All', 'smart-casual', 'casual', 'formal', 'minimalist', 'classic'] as (StyleType | 'All')[]).map(style => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={`px-3 py-1 rounded-full text-[10px] font-mono-tag uppercase tracking-wider transition-all whitespace-nowrap ${
                  selectedStyle === style
                    ? 'bg-[#1A1A1A] text-white font-bold'
                    : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#EBEBE6]'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Wardrobe Items Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        
        {/* "Add Item" Card always first or prominent */}
        <div
          onClick={() => onOpenUpload(activeCategory !== 'All' ? activeCategory : 'Shirts')}
          className="aspect-[3/4] border-2 border-dashed border-[#1A1A1A]/20 rounded-xl flex flex-col items-center justify-center gap-3 bg-white/50 hover:bg-white hover:border-[#1A1A1A]/50 transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-full bg-[#1A1A1A]/5 flex items-center justify-center text-[#1A1A1A] group-hover:scale-110 group-hover:bg-[#1A1A1A] group-hover:text-white transition-all">
            <Plus className="w-5 h-5" />
          </div>
          <div className="text-center">
            <span className="text-xs font-mono-tag font-bold uppercase tracking-wider text-[#1A1A1A] block">
              Add {activeCategory !== 'All' ? activeCategory.slice(0, -1) : 'Item'}
            </span>
            <span className="text-[10px] text-[#1A1A1A]/50">Photo or Camera</span>
          </div>
        </div>

        {/* Existing Items */}
        {filteredWardrobe.map((item) => (
          <div
            key={item.id}
            className="group aspect-[3/4] bg-white rounded-xl border border-[#1A1A1A]/10 overflow-hidden relative shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            {/* Image Container */}
            <div className="relative w-full h-full overflow-hidden bg-[#EBEBE6]">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Top category badge */}
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#1A1A1A]/70 backdrop-blur-md text-white rounded text-[9px] font-mono-tag uppercase tracking-wider">
                {item.category}
              </div>

              {/* Hover actions overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2.5 p-4 text-center">
                <button
                  onClick={() => onFindOutfitWithItem(item.id)}
                  className="w-full py-2 bg-white text-[#1A1A1A] rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md hover:bg-amber-100 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                  <span>Style This Piece</span>
                </button>

                <button
                  onClick={() => setInspectedItem(item)}
                  className="w-full py-2 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-white/30 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect AI Spec</span>
                </button>

                <button
                  onClick={(e) => { e.stopPropagation(); onDeleteItem(item.id); }}
                  className="mt-1 text-red-300 hover:text-red-100 text-[10px] flex items-center gap-1 opacity-80 hover:opacity-100"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Remove</span>
                </button>
              </div>

              {/* Bottom info bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-6 text-white">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                    style={{ backgroundColor: item.hex }}
                  />
                  <p className="text-[10px] font-bold uppercase tracking-wider truncate">
                    {item.color}
                  </p>
                </div>
                <p className="font-serif text-xs font-semibold truncate text-white/90">
                  {item.name}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredWardrobe.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#1A1A1A]/10 p-12 text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#1A1A1A] mx-auto">
            <Layers className="w-8 h-8 text-[#1A1A1A]/40" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
            {wardrobe.length === 0 ? 'Your Wardrobe is Empty' : 'No Garments in this Category'}
          </h3>
          <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
            {searchQuery 
              ? `No items matched "${searchQuery}".` 
              : wardrobe.length === 0 
                ? 'Upload photos or use your camera to snap your shirts, tees, pants, trousers, or shorts.' 
                : `No ${activeCategory} currently saved. Add your ${activeCategory.toLowerCase()} to complete your collection.`}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenUpload(activeCategory !== 'All' ? activeCategory : 'Shirts')}
              className="px-6 py-3 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Upload Garments</span>
            </button>
          </div>
        </div>
      )}

      {/* Item Detailed AI Spec Inspection Modal */}
      {inspectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#F5F5F0] w-full max-w-2xl rounded-2xl border border-[#1A1A1A]/20 shadow-2xl overflow-hidden">
            
            {/* Header */}
            <div className="p-6 bg-white border-b border-[#1A1A1A]/10 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/60 font-bold">
                  AI Garment Intelligence
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] mt-0.5">
                  {inspectedItem.name}
                </h3>
              </div>
              <button
                onClick={() => setInspectedItem(null)}
                className="p-1.5 rounded-full hover:bg-[#F5F5F0] text-[#1A1A1A]"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6">
              <div className="sm:col-span-5 aspect-[3/4] bg-[#EBEBE6] rounded-xl overflow-hidden shadow-inner">
                <img
                  src={inspectedItem.image}
                  alt={inspectedItem.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-7 space-y-4">
                {/* Color and Swatch */}
                <div className="p-3.5 bg-white rounded-xl border border-[#1A1A1A]/10 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono-tag uppercase text-[#1A1A1A]/60 block">Dominant Color</span>
                    <span className="font-serif font-bold text-sm text-[#1A1A1A]">{inspectedItem.color}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full border border-[#1A1A1A]/20 shadow-sm"
                      style={{ backgroundColor: inspectedItem.hex }}
                    />
                    <span className="text-[10px] font-mono-tag text-[#1A1A1A]/60">{inspectedItem.hex}</span>
                  </div>
                </div>

                {/* Grid of attributes */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-[#1A1A1A]/10">
                    <span className="text-[9px] font-mono-tag uppercase text-[#1A1A1A]/50 block">Category</span>
                    <span className="font-bold text-[#1A1A1A]">{inspectedItem.category}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#1A1A1A]/10">
                    <span className="text-[9px] font-mono-tag uppercase text-[#1A1A1A]/50 block">Style</span>
                    <span className="font-bold text-[#1A1A1A] capitalize">{inspectedItem.style}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#1A1A1A]/10">
                    <span className="text-[9px] font-mono-tag uppercase text-[#1A1A1A]/50 block">Material</span>
                    <span className="font-bold text-[#1A1A1A] truncate">{inspectedItem.material}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#1A1A1A]/10">
                    <span className="text-[9px] font-mono-tag uppercase text-[#1A1A1A]/50 block">Fit Profile</span>
                    <span className="font-bold text-[#1A1A1A]">{inspectedItem.fit}</span>
                  </div>
                </div>

                {/* Pattern and season */}
                <div className="p-3 bg-white rounded-xl border border-[#1A1A1A]/10 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#1A1A1A]/60">Pattern:</span>
                    <span className="font-bold text-[#1A1A1A]">{inspectedItem.pattern}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#1A1A1A]/60">Seasonality:</span>
                    <span className="font-bold text-[#1A1A1A]">{inspectedItem.seasons.join(', ')}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {inspectedItem.tags.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-full bg-white border border-[#1A1A1A]/10 text-[9px] font-mono-tag uppercase font-bold text-[#1A1A1A]/80">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 bg-white border-t border-[#1A1A1A]/10 flex items-center justify-between">
              <button
                onClick={() => {
                  const id = inspectedItem.id;
                  setInspectedItem(null);
                  onDeleteItem(id);
                }}
                className="text-xs text-red-600 hover:text-red-800 font-bold uppercase tracking-wider flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Garment</span>
              </button>

              <button
                onClick={() => {
                  const id = inspectedItem.id;
                  setInspectedItem(null);
                  onFindOutfitWithItem(id);
                }}
                className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Find Outfits with This</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
