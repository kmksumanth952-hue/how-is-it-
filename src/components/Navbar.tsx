import React, { useState } from 'react';
import { 
  Sparkles, 
  Shirt, 
  Heart, 
  Compass, 
  Dice5, 
  SunMedium, 
  Plus, 
  Menu, 
  X,
  Palette
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'wardrobe' | 'find' | 'saved';
  setActiveTab: (tab: 'home' | 'wardrobe' | 'find' | 'saved') => void;
  savedCount: number;
  wardrobeCount: number;
  onOpenUpload: () => void;
  onOpenDailyStylist: () => void;
  onOpenSurpriseMe: () => void;
  onOpenColorGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  wardrobeCount,
  onOpenUpload,
  onOpenDailyStylist,
  onOpenSurpriseMe,
  onOpenColorGuide,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F0]/90 backdrop-blur-md border-b border-[#1A1A1A]/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Monogram & Title */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-brand-logo"
        >
          <div className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white font-serif italic text-base font-bold shadow-sm group-hover:scale-105 transition-transform">
            FM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-display text-2xl font-bold tracking-tight text-[#1A1A1A]">
                FitMatch AI
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[9px] font-mono-tag uppercase tracking-widest bg-[#1A1A1A]/5 rounded text-[#1A1A1A]/70">
                v2.5
              </span>
            </div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#1A1A1A]/50 font-bold -mt-0.5">
              Wardrobe Intelligence
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <button
            id="nav-tab-home"
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'home'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
            }`}
          >
            Home
          </button>
          <button
            id="nav-tab-wardrobe"
            onClick={() => setActiveTab('wardrobe')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeTab === 'wardrobe'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
            }`}
          >
            <Shirt className="w-3.5 h-3.5" />
            My Wardrobe
            {wardrobeCount > 0 && (
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTab === 'wardrobe' ? 'bg-white/20 text-white' : 'bg-[#1A1A1A]/10 text-[#1A1A1A]'
              }`}>
                {wardrobeCount}
              </span>
            )}
          </button>
          <button
            id="nav-tab-find"
            onClick={() => setActiveTab('find')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeTab === 'find'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Find Outfit
          </button>
          <button
            id="nav-tab-saved"
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              activeTab === 'saved'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${savedCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            My Outfits
            {savedCount > 0 && (
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTab === 'saved' ? 'bg-white/20 text-white' : 'bg-rose-500/10 text-rose-700 font-bold'
              }`}>
                {savedCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Quick Actions */}
        <div className="hidden lg:flex items-center gap-2">
          {/* What to wear today */}
          <button
            id="btn-daily-stylist-nav"
            onClick={onOpenDailyStylist}
            title="What should I wear today?"
            className="p-2.5 rounded-full border border-[#1A1A1A]/15 text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-all flex items-center gap-1 text-xs font-medium"
          >
            <SunMedium className="w-4 h-4 text-amber-600" />
            <span className="text-[11px] font-bold uppercase tracking-wider hidden xl:inline">Daily Look</span>
          </button>

          {/* Surprise me */}
          <button
            id="btn-surprise-nav"
            onClick={onOpenSurpriseMe}
            title="Surprise Me with an Outfit"
            className="p-2.5 rounded-full border border-[#1A1A1A]/15 text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-all flex items-center gap-1 text-xs font-medium"
          >
            <Dice5 className="w-4 h-4 text-purple-700" />
            <span className="text-[11px] font-bold uppercase tracking-wider hidden xl:inline">Surprise Me</span>
          </button>

          {/* Color Guide */}
          <button
            id="btn-color-guide-nav"
            onClick={onOpenColorGuide}
            title="Color Harmony Guide"
            className="p-2.5 rounded-full border border-[#1A1A1A]/15 text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition-all"
          >
            <Palette className="w-4 h-4 text-[#1A1A1A]" />
          </button>

          {/* Upload Button */}
          <button
            id="btn-upload-nav"
            onClick={onOpenUpload}
            className="ml-2 px-4 py-2.5 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Clothes</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenUpload}
            className="p-2 bg-[#1A1A1A] text-white rounded-full"
            title="Upload Clothes"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F5F0] border-b border-[#1A1A1A]/10 px-6 py-5 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'home' ? 'bg-[#1A1A1A] text-white' : 'bg-white border border-[#1A1A1A]/10'
              }`}
            >
              <Compass className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={() => { setActiveTab('wardrobe'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'wardrobe' ? 'bg-[#1A1A1A] text-white' : 'bg-white border border-[#1A1A1A]/10'
              }`}
            >
              <Shirt className="w-4 h-4" />
              Wardrobe ({wardrobeCount})
            </button>
            <button
              onClick={() => { setActiveTab('find'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'find' ? 'bg-[#1A1A1A] text-white' : 'bg-white border border-[#1A1A1A]/10'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Find Outfit
            </button>
            <button
              onClick={() => { setActiveTab('saved'); setMobileMenuOpen(false); }}
              className={`p-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                activeTab === 'saved' ? 'bg-[#1A1A1A] text-white' : 'bg-white border border-[#1A1A1A]/10'
              }`}
            >
              <Heart className="w-4 h-4 text-rose-500" />
              Saved ({savedCount})
            </button>
          </div>

          <div className="pt-2 border-t border-[#1A1A1A]/10 flex flex-col gap-2">
            <button
              onClick={() => { onOpenDailyStylist(); setMobileMenuOpen(false); }}
              className="w-full p-2.5 rounded-lg bg-white border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 text-amber-800"
            >
              <SunMedium className="w-4 h-4 text-amber-600" />
              What Should I Wear Today?
            </button>
            <button
              onClick={() => { onOpenSurpriseMe(); setMobileMenuOpen(false); }}
              className="w-full p-2.5 rounded-lg bg-white border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 text-purple-900"
            >
              <Dice5 className="w-4 h-4 text-purple-700" />
              🎲 Surprise Me (Random Look)
            </button>
            <button
              onClick={() => { onOpenColorGuide(); setMobileMenuOpen(false); }}
              className="w-full p-2.5 rounded-lg bg-white border border-[#1A1A1A]/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 text-[#1A1A1A]"
            >
              <Palette className="w-4 h-4" />
              Color Harmony Theory
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
