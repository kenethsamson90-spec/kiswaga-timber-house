import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, ArrowLeftRight, CheckCircle2 } from 'lucide-react';

export const RawToRefinedSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge-swahili">Kutoka Gogo Hadi Sanaa</span>
            <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
              Interactive Transformation
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-charcoal-900 dark:text-cream-50 font-semibold mt-1">
            From Raw Sawn Log to Refined Architectural Masterpiece
          </h3>
        </div>
        <p className="text-xs text-charcoal-500 dark:text-cream-300 font-light max-w-sm">
          Drag the center handle to witness the transformation of rough African forest timber into satin-polished luxury woodcraft.
        </p>
      </div>

      {/* Interactive Slider Container */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        className="relative h-[380px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden select-none cursor-ew-resize border border-charcoal-300 dark:border-charcoal-700 shadow-2xl"
      >
        
        {/* RIGHT LAYER: Refined Finished Wood (Full width base) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1600&q=80"
            alt="Refined polished African hardwood furniture and architectural panel"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
          
          {/* Refined Label (Right side) */}
          <div className="absolute bottom-6 right-6 z-10 text-right space-y-1 bg-charcoal-950/80 p-4 border border-wood-500/40 backdrop-blur-md max-w-xs">
            <div className="flex items-center justify-end gap-1.5 text-amber-400 text-xs uppercase tracking-widest font-bold">
              <Sparkles size={14} />
              <span>STAGE 2: REFINED TIMBER</span>
            </div>
            <h4 className="text-base font-serif font-bold text-cream-50">
              Kiln-Dried & Hand-Finished
            </h4>
            <p className="text-[11px] text-cream-300 font-light">
              10% stabilized moisture, 4-side planed, grain-matched, and protected with non-toxic botanical oils.
            </p>
          </div>
        </div>

        {/* LEFT LAYER: Raw Sawn Timber (Clipped by slider position) */}
        <div 
          className="absolute inset-0 h-full overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
            alt="Raw sawmill timber logs and rough sawn lumber"
            className="absolute inset-0 w-full h-full object-cover object-center max-w-none"
            style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
          
          {/* Raw Label (Left side) */}
          <div className="absolute bottom-6 left-6 z-10 space-y-1 bg-charcoal-950/80 p-4 border border-charcoal-700 backdrop-blur-md max-w-xs">
            <div className="flex items-center gap-1.5 text-forest-300 text-xs uppercase tracking-widest font-bold">
              <span>STAGE 1: RAW FOREST TIMBER</span>
            </div>
            <h4 className="text-base font-serif font-bold text-cream-50">
              Selective Concession Harvest
            </h4>
            <p className="text-[11px] text-cream-300 font-light">
              Full-density unseasoned African Teak log, green fiber moisture ~65%, rough bark and band saw kerf.
            </p>
          </div>
        </div>

        {/* Draggable Divider Line & Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-amber-400 z-20 shadow-2xl flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div 
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-charcoal-950 border-2 border-amber-400 rounded-full flex items-center justify-center text-amber-400 shadow-2xl pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
          >
            <ArrowLeftRight size={18} />
          </div>
        </div>

      </div>

      {/* Feature Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 bg-cream-100/60 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 flex items-start gap-3">
          <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-charcoal-900 dark:text-cream-100">
              60-Day Scientific Kiln Curing
            </h5>
            <p className="text-[11px] text-charcoal-600 dark:text-cream-400 font-light mt-0.5">
              Eliminates internal warping and cellular stress.
            </p>
          </div>
        </div>

        <div className="p-4 bg-cream-100/60 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 flex items-start gap-3">
          <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-charcoal-900 dark:text-cream-100">
              ±0.5mm 4-Sided Planing (S4S)
            </h5>
            <p className="text-[11px] text-charcoal-600 dark:text-cream-400 font-light mt-0.5">
              Micro-calibrated industrial molders for silky square surfaces.
            </p>
          </div>
        </div>

        <div className="p-4 bg-cream-100/60 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 flex items-start gap-3">
          <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-charcoal-900 dark:text-cream-100">
              Master Hand-Rubbed Finishes
            </h5>
            <p className="text-[11px] text-charcoal-600 dark:text-cream-400 font-light mt-0.5">
              Enhances natural African wood grain and golden patina.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
