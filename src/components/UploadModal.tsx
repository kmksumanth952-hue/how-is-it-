import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  X, 
  Upload, 
  Camera, 
  Sparkles, 
  Trash2, 
  Check, 
  RefreshCw, 
  Image as ImageIcon,
  Tag,
  Palette,
  Layers,
  Sliders
} from 'lucide-react';
import { Category, ClothingItem, FitType, StyleType } from '../types';
import { analyzeUploadedClothingItem } from '../services/imageAnalysis';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItems: (items: ClothingItem[]) => void;
  defaultCategory?: Category;
}

interface PendingItem {
  id: string;
  image: string;
  name: string;
  category: Category;
  color: string;
  hex: string;
  style: StyleType;
  material: string;
  fit: FitType;
  pattern: string;
  isAnalyzing: boolean;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onAddItems,
  defaultCategory = 'Shirts',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(defaultCategory);
  const [pendingItems, setPendingItems] = useState<PendingItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const stopCamera = useCallback(() => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setIsCameraActive(false);
  }, [cameraStream]);

  // Sync default category if passed
  useEffect(() => {
    if (defaultCategory) setSelectedCategory(defaultCategory);
  }, [defaultCategory]);

  // Clean up camera stream when modal closes
  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setPendingItems([]);
    }
  }, [isOpen, stopCamera]);

  if (!isOpen) return null;

  const categories: { name: Category; emoji: string }[] = [
    { name: 'Shirts', emoji: '👕' },
    { name: 'T-Shirts', emoji: '👚' },
    { name: 'Pants', emoji: '👖' },
    { name: 'Trousers', emoji: '👔' },
    { name: 'Shorts', emoji: '🩳' },
  ];

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    
    for (const file of fileArray) {
      if (!file.type.startsWith('image/')) continue;

      const reader = new FileReader();
      reader.onload = async (e) => {
        const imageSrc = e.target?.result as string;
        const tempId = 'pending-' + Math.random().toString(36).substring(2, 9);
        const fileNameBase = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

        // Add to pending with analyzing state
        const initialPending: PendingItem = {
          id: tempId,
          image: imageSrc,
          name: fileNameBase.length > 2 ? fileNameBase : `${selectedCategory.slice(0, -1)}`,
          category: selectedCategory,
          color: 'Analyzing...',
          hex: '#D6D6CF',
          style: 'casual',
          material: 'Analyzing...',
          fit: 'Regular',
          pattern: 'Solid',
          isAnalyzing: true,
        };

        setPendingItems(prev => [...prev, initialPending]);

        // Run AI Analysis
        try {
          const analyzed = await analyzeUploadedClothingItem(imageSrc, selectedCategory, fileNameBase);
          setPendingItems(prev => prev.map(item => {
            if (item.id === tempId) {
              return {
                ...item,
                name: analyzed.name,
                color: analyzed.color,
                hex: analyzed.hex,
                style: analyzed.style,
                material: analyzed.material,
                fit: analyzed.fit,
                pattern: analyzed.pattern,
                isAnalyzing: false,
              };
            }
            return item;
          }));
        } catch {
          setPendingItems(prev => prev.map(item => item.id === tempId ? { ...item, isAnalyzing: false, color: 'Detected Garment' } : item));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleStartCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access error:', err);
      alert('Unable to access camera. Please upload an image file instead.');
      setIsCameraActive(false);
    }
  };

  const handleCaptureSnapshot = async () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageSrc = canvas.toDataURL('image/jpeg', 0.9);

    stopCamera();

    const tempId = 'pending-' + Math.random().toString(36).substring(2, 9);
    const initialPending: PendingItem = {
      id: tempId,
      image: imageSrc,
      name: `My ${selectedCategory.slice(0, -1)}`,
      category: selectedCategory,
      color: 'Analyzing...',
      hex: '#D6D6CF',
      style: 'smart-casual',
      material: 'Analyzing...',
      fit: 'Tailored',
      pattern: 'Solid',
      isAnalyzing: true,
    };
    setPendingItems(prev => [...prev, initialPending]);

    const analyzed = await analyzeUploadedClothingItem(imageSrc, selectedCategory);
    setPendingItems(prev => prev.map(item => {
      if (item.id === tempId) {
        return {
          ...item,
          name: analyzed.name,
          color: analyzed.color,
          hex: analyzed.hex,
          style: analyzed.style,
          material: analyzed.material,
          fit: analyzed.fit,
          pattern: analyzed.pattern,
          isAnalyzing: false,
        };
      }
      return item;
    }));
  };

  const handleRemovePending = (id: string) => {
    setPendingItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateItemCategory = (id: string, newCat: Category) => {
    setPendingItems(prev => prev.map(item => item.id === id ? { ...item, category: newCat } : item));
  };

  const handleUpdateItemName = (id: string, newName: string) => {
    setPendingItems(prev => prev.map(item => item.id === id ? { ...item, name: newName } : item));
  };

  const handleConfirmAddAll = () => {
    const finalItems: ClothingItem[] = pendingItems.map(item => ({
      id: 'item-' + Math.random().toString(36).substring(2, 9),
      name: item.name,
      image: item.image,
      category: item.category,
      color: item.color,
      hex: item.hex,
      secondaryColors: [item.color, 'Neutral Tone'],
      pattern: item.pattern,
      style: item.style,
      material: item.material,
      fit: item.fit,
      seasons: item.category === 'Shorts' ? ['Summer', 'Spring'] : ['All Season', 'Spring', 'Fall'],
      tags: ['AI Analyzed', 'Custom Upload'],
      addedAt: Date.now(),
    }));

    onAddItems(finalItems);
    setPendingItems([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#F5F5F0] w-full max-w-4xl rounded-2xl border border-[#1A1A1A]/20 shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 bg-white border-b border-[#1A1A1A]/10 flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] font-mono-tag uppercase tracking-widest text-[#1A1A1A]/60 font-bold">
              AI Wardrobe Upload
            </span>
            <h3 className="text-2xl font-serif-display font-bold text-[#1A1A1A]">
              Add Clothes to Your Wardrobe
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F5F0] text-[#1A1A1A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Category selection */}
          <div>
            <label className="block text-xs font-mono-tag uppercase tracking-wider font-bold text-[#1A1A1A]/80 mb-2.5">
              Select Category for Next Upload:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {categories.map(cat => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedCategory === cat.name
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                      : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
                  }`}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Camera View or Upload Area */}
          {isCameraActive ? (
            <div className="bg-black rounded-2xl overflow-hidden relative aspect-video flex flex-col items-center justify-center shadow-inner">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 flex items-center gap-4">
                <button
                  onClick={handleCaptureSnapshot}
                  className="px-6 py-3 bg-white text-[#1A1A1A] rounded-full text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                >
                  <Camera className="w-4 h-4" />
                  <span>Capture Photo</span>
                </button>
                <button
                  onClick={stopCamera}
                  className="px-5 py-3 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white/30 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all bg-white flex flex-col items-center justify-center cursor-pointer relative ${
                isDragging
                  ? 'border-[#1A1A1A] bg-[#EBEBE6]'
                  : 'border-[#1A1A1A]/20 hover:border-[#1A1A1A]/50'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />

              <div className="w-14 h-14 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#1A1A1A] mb-4">
                <Upload className="w-6 h-6" />
              </div>

              <h4 className="font-serif text-lg font-bold text-[#1A1A1A]">
                Drag & drop clothing images here
              </h4>
              <p className="text-xs text-[#1A1A1A]/60 mt-1 max-w-sm">
                Upload photos of your {selectedCategory.toLowerCase()} (JPEG, PNG, WEBP). Multiple files supported.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-5" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black transition-all"
                >
                  Browse Files
                </button>
                <button
                  type="button"
                  onClick={handleStartCamera}
                  className="px-5 py-2.5 bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#F5F5F0] transition-all flex items-center gap-2"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Take Live Photo</span>
                </button>
              </div>
            </div>
          )}

          {/* Pending / Analyzed items preview list */}
          {pendingItems.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center">
                <h4 className="font-serif font-bold text-lg text-[#1A1A1A]">
                  Analyzed Items ({pendingItems.length})
                </h4>
                <span className="text-[11px] font-mono-tag text-[#1A1A1A]/60">
                  Ready to add to your collection
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pendingItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-xl border border-[#1A1A1A]/10 shadow-sm flex gap-4 relative overflow-hidden"
                  >
                    {/* Thumbnail */}
                    <div className="w-24 h-28 bg-[#EBEBE6] rounded-lg overflow-hidden shrink-0 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {item.isAnalyzing && (
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex flex-col items-center justify-center text-white">
                          <Sparkles className="w-5 h-5 animate-spin text-amber-300 mb-1" />
                          <span className="text-[9px] font-mono-tag uppercase tracking-wider">Analyzing</span>
                        </div>
                      )}
                    </div>

                    {/* Details & Editable fields */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-1">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleUpdateItemName(item.id, e.target.value)}
                          className="font-serif font-bold text-sm text-[#1A1A1A] w-full border-b border-transparent focus:border-[#1A1A1A] outline-none pb-0.5"
                          placeholder="Garment Name"
                        />
                        <button
                          onClick={() => handleRemovePending(item.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Category selector */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono-tag text-[#1A1A1A]/50">Category:</span>
                        <select
                          value={item.category}
                          onChange={(e) => handleUpdateItemCategory(item.id, e.target.value as Category)}
                          className="text-xs bg-[#F5F5F0] border border-[#1A1A1A]/10 rounded px-2 py-0.5 font-medium outline-none"
                        >
                          {categories.map(c => (
                            <option key={c.name} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* AI tags display */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#F5F5F0] text-[10px] font-medium text-[#1A1A1A]">
                          <div
                            className="w-2.5 h-2.5 rounded-full border border-black/10"
                            style={{ backgroundColor: item.hex }}
                          />
                          <span>{item.color}</span>
                        </div>

                        <span className="px-2 py-0.5 rounded bg-[#F5F5F0] text-[10px] font-medium text-[#1A1A1A]">
                          {item.style}
                        </span>

                        <span className="px-2 py-0.5 rounded bg-[#F5F5F0] text-[10px] font-medium text-[#1A1A1A]/70">
                          {item.fit}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-white border-t border-[#1A1A1A]/10 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-[#1A1A1A]/20 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-[#F5F5F0] transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={pendingItems.length === 0 || pendingItems.some(i => i.isAnalyzing)}
            onClick={handleConfirmAddAll}
            className="px-7 py-3 bg-[#1A1A1A] hover:bg-black disabled:opacity-40 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Add {pendingItems.length} {pendingItems.length === 1 ? 'Item' : 'Items'} to Wardrobe</span>
          </button>
        </div>

      </div>
    </div>
  );
};
