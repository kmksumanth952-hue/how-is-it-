import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { WardrobeView } from './components/WardrobeView';
import { OutfitGeneratorView } from './components/OutfitGeneratorView';
import { SavedOutfitsView } from './components/SavedOutfitsView';
import { UploadModal } from './components/UploadModal';
import { DailyStylistModal } from './components/DailyStylistModal';
import { SurpriseMeModal } from './components/SurpriseMeModal';
import { ColorGuideModal } from './components/ColorGuideModal';
import { Category, ClothingItem, Outfit } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'wardrobe' | 'find' | 'saved'>('home');
  const [wardrobe, setWardrobe] = useState<ClothingItem[]>(() => {
    try {
      // Clear legacy default wardrobe demo data from previous storage version
      if (localStorage.getItem('fitmatch_wardrobe_v2')) {
        localStorage.removeItem('fitmatch_wardrobe_v2');
      }
      const saved = localStorage.getItem('fitmatch_user_wardrobe_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Error loading wardrobe from local storage:', e);
    }
    return []; // Empty by default: user styles strictly with their own uploaded items
  });

  const [savedOutfits, setSavedOutfits] = useState<Outfit[]>(() => {
    try {
      const saved = localStorage.getItem('fitmatch_saved_outfits_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Error loading saved outfits from local storage:', e);
    }
    return [];
  });

  // Modal states
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadDefaultCategory, setUploadDefaultCategory] = useState<Category>('Shirts');
  const [isDailyStylistOpen, setIsDailyStylistOpen] = useState(false);
  const [isSurpriseMeOpen, setIsSurpriseMeOpen] = useState(false);
  const [isColorGuideOpen, setIsColorGuideOpen] = useState(false);
  const [focusItemId, setFocusItemId] = useState<string | undefined>(undefined);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('fitmatch_user_wardrobe_v3', JSON.stringify(wardrobe));
    } catch (e) {
      console.error('Error saving wardrobe:', e);
    }
  }, [wardrobe]);

  useEffect(() => {
    try {
      localStorage.setItem('fitmatch_saved_outfits_v3', JSON.stringify(savedOutfits));
    } catch (e) {
      console.error('Error saving outfits:', e);
    }
  }, [savedOutfits]);

  // Wardrobe actions
  const handleAddItems = (newItems: ClothingItem[]) => {
    setWardrobe(prev => [...newItems, ...prev]);
  };

  const handleDeleteItem = (id: string) => {
    setWardrobe(prev => prev.filter(item => item.id !== id));
    if (focusItemId === id) setFocusItemId(undefined);
  };

  const handleClearWardrobe = () => {
    setWardrobe([]);
    setFocusItemId(undefined);
  };

  // Outfit actions
  const handleSaveOutfit = (outfit: Outfit) => {
    setSavedOutfits(prev => {
      if (prev.some(o => o.id === outfit.id)) return prev;
      return [{ ...outfit, savedAt: Date.now() }, ...prev];
    });
  };

  const handleRemoveSavedOutfit = (outfitId: string) => {
    setSavedOutfits(prev => prev.filter(o => o.id !== outfitId));
  };

  const handleOpenUploadForCategory = (category?: Category) => {
    if (category) setUploadDefaultCategory(category);
    setIsUploadOpen(true);
  };

  const handleFindOutfitWithItem = (itemId: string) => {
    setFocusItemId(itemId);
    setActiveTab('find');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#1A1A1A] selection:text-white">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab !== 'find') setFocusItemId(undefined);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        savedCount={savedOutfits.length}
        wardrobeCount={wardrobe.length}
        onOpenUpload={() => handleOpenUploadForCategory('Shirts')}
        onOpenDailyStylist={() => setIsDailyStylistOpen(true)}
        onOpenSurpriseMe={() => setIsSurpriseMeOpen(true)}
        onOpenColorGuide={() => setIsColorGuideOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        {activeTab === 'home' && (
          <LandingPage
            onStartWardrobe={() => {
              setActiveTab('wardrobe');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onFindOutfit={() => {
              setActiveTab('find');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenUpload={() => handleOpenUploadForCategory('Shirts')}
            onOpenDailyStylist={() => setIsDailyStylistOpen(true)}
            onOpenSurpriseMe={() => setIsSurpriseMeOpen(true)}
            wardrobe={wardrobe}
          />
        )}

        {activeTab === 'wardrobe' && (
          <WardrobeView
            wardrobe={wardrobe}
            onDeleteItem={handleDeleteItem}
            onOpenUpload={handleOpenUploadForCategory}
            onFindOutfitWithItem={handleFindOutfitWithItem}
            onClearWardrobe={handleClearWardrobe}
          />
        )}

        {activeTab === 'find' && (
          <OutfitGeneratorView
            wardrobe={wardrobe}
            savedOutfits={savedOutfits}
            onSaveOutfit={handleSaveOutfit}
            onOpenUpload={() => handleOpenUploadForCategory('Shirts')}
            focusItemId={focusItemId}
            onClearFocusItem={() => setFocusItemId(undefined)}
          />
        )}

        {activeTab === 'saved' && (
          <SavedOutfitsView
            savedOutfits={savedOutfits}
            onRemoveSaved={handleRemoveSavedOutfit}
            onNavigateToFind={() => {
              setActiveTab('find');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Modals */}
      {isUploadOpen && (
        <UploadModal
          isOpen={isUploadOpen}
          onClose={() => setIsUploadOpen(false)}
          onAddItems={handleAddItems}
          defaultCategory={uploadDefaultCategory}
        />
      )}

      {isDailyStylistOpen && (
        <DailyStylistModal
          isOpen={isDailyStylistOpen}
          onClose={() => setIsDailyStylistOpen(false)}
          wardrobe={wardrobe}
          onSaveOutfit={handleSaveOutfit}
        />
      )}

      {isSurpriseMeOpen && (
        <SurpriseMeModal
          isOpen={isSurpriseMeOpen}
          onClose={() => setIsSurpriseMeOpen(false)}
          wardrobe={wardrobe}
          onSaveOutfit={handleSaveOutfit}
        />
      )}

      {isColorGuideOpen && (
        <ColorGuideModal
          isOpen={isColorGuideOpen}
          onClose={() => setIsColorGuideOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-[#1A1A1A]/10 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white font-serif italic text-xs font-bold">
              FM
            </div>
            <div>
              <p className="font-serif font-bold text-sm text-[#1A1A1A]">FitMatch AI</p>
              <p className="text-[10px] uppercase font-mono-tag tracking-widest text-[#1A1A1A]/50">
                Wardrobe Intelligence & Outfit Harmonizer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#1A1A1A]/70 font-mono-tag uppercase tracking-wider">
            <button onClick={() => setActiveTab('home')} className="hover:text-[#1A1A1A]">Home</button>
            <button onClick={() => setActiveTab('wardrobe')} className="hover:text-[#1A1A1A]">Wardrobe</button>
            <button onClick={() => setActiveTab('find')} className="hover:text-[#1A1A1A]">Find Outfit</button>
            <button onClick={() => setActiveTab('saved')} className="hover:text-[#1A1A1A]">My Outfits ({savedOutfits.length})</button>
            <button onClick={() => setIsColorGuideOpen(true)} className="hover:text-[#1A1A1A]">Color Theory</button>
          </div>

          <p className="text-[11px] text-[#1A1A1A]/40 font-mono-tag">
            © {new Date().getFullYear()} FitMatch AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
