import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Tag } from 'lucide-react';
import { GalleryItem } from '../../types';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal-950/90 backdrop-blur-lg animate-reveal select-none"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 text-cream-200 hover:text-white bg-charcoal-900/80 border border-charcoal-700 hover:border-amber-400 transition-colors z-50"
        aria-label="Close Lightbox"
      >
        <X size={22} />
      </button>

      {/* Prev / Next Controls */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 sm:left-8 p-3 text-cream-200 hover:text-amber-400 bg-charcoal-900/80 border border-charcoal-700 hover:border-amber-400 transition-colors z-50"
        aria-label="Previous Image"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 sm:right-8 p-3 text-cream-200 hover:text-amber-400 bg-charcoal-900/80 border border-charcoal-700 hover:border-amber-400 transition-colors z-50"
        aria-label="Next Image"
      >
        <ChevronRight size={24} />
      </button>

      {/* Modal Container */}
      <div 
        className="relative max-w-5xl w-full max-h-[90vh] bg-charcoal-900 border border-charcoal-700 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Main Image */}
        <div className="relative flex-1 bg-charcoal-950 flex items-center justify-center min-h-[350px] sm:min-h-[500px]">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[65vh] w-auto max-w-full object-contain mx-auto"
          />
        </div>

        {/* Caption Bar */}
        <div className="p-6 bg-charcoal-900 border-t border-charcoal-800 text-cream-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3 text-xs">
              <span className="text-amber-400 font-bold uppercase tracking-wider">
                {item.category}
              </span>
              <span className="text-charcoal-500">•</span>
              <span className="flex items-center gap-1 text-cream-300">
                <MapPin size={12} className="text-wood-400" />
                {item.location}
              </span>
            </div>
            <h4 className="text-lg font-serif font-bold text-cream-50">
              {item.title}
            </h4>
            <p className="text-xs text-cream-300 font-light max-w-2xl">
              {item.description}
            </p>
          </div>

          <div className="text-[11px] text-charcoal-400 font-mono shrink-0">
            Press Esc to close • ← → to browse
          </div>
        </div>
      </div>
    </div>
  );
};
