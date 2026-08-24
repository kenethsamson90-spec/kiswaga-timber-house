import React from 'react';
import { Ruler, Layers, Sparkles, CheckCircle2, Box, Info } from 'lucide-react';

export const MeasurementGuide: React.FC = () => {
  return (
    <div className="space-y-10">
      
      {/* Section Header */}
      <div className="space-y-2 text-center max-w-3xl mx-auto">
        <span className="badge-swahili">Elimu ya Vipimo vya Mbao</span>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-charcoal-900 dark:text-cream-50 font-bold">
          The Architectural Guide to Timber Measurement & Sizing
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
          Understanding nominal vs. actual finished sizes, volumetric formulas ($m^3$ vs. board feet), and cutting grain orientations before placing your sawmill order.
        </p>
      </div>

      {/* 3 Core Educational Concept Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Nominal vs Actual Finished (S4S) */}
        <div className="glass-card p-6 sm:p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
          <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
            <Ruler size={22} />
          </div>
          <h4 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
            1. Nominal vs. Actual S4S Sizes
          </h4>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
            "Nominal size" refers to the rough green sawn dimension before drying and planing. When timber is planed on four sides (S4S), it reduces slightly to its "actual finished dimension".
          </p>
          
          <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-300 dark:border-charcoal-800 text-[11px] font-mono space-y-1">
            <div className="flex justify-between">
              <span className="text-charcoal-500">2" x 4" (50x100mm):</span>
              <span className="font-bold text-wood-600 dark:text-amber-400">Actual: 45 x 90mm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-500">2" x 6" (50x150mm):</span>
              <span className="font-bold text-wood-600 dark:text-amber-400">Actual: 45 x 140mm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-500">1" x 6" (25x150mm):</span>
              <span className="font-bold text-wood-600 dark:text-amber-400">Actual: 20 x 140mm</span>
            </div>
          </div>
        </div>

        {/* Card 2: Calculating Volume (m³ & Board Feet) */}
        <div className="glass-card p-6 sm:p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
          <div className="p-3 bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 w-fit border border-forest-600/30">
            <Box size={22} />
          </div>
          <h4 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
            2. Volumetric Estimations (m³)
          </h4>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
            In East Africa and international commerce, structural lumber is traded by cubic meter ($m^3$) volume or linear meter.
          </p>
          
          <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-300 dark:border-charcoal-800 text-[11px] font-mono space-y-1">
            <span className="font-bold text-forest-700 dark:text-forest-400 block uppercase">Formula (Mita za Ujazo):</span>
            <p className="text-charcoal-700 dark:text-cream-300 text-[10px]">
              Volume (m³) = Unene (m) × Upana (m) × Urefu (m) × Idadi
            </p>
            <p className="text-[10px] text-charcoal-500 pt-1">
              1 Cubic Meter (m³) = 423.78 Board Feet
            </p>
          </div>
        </div>

        {/* Card 3: Grain Orientation & Stability */}
        <div className="glass-card p-6 sm:p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
          <div className="p-3 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 w-fit border border-amber-500/30">
            <Layers size={22} />
          </div>
          <h4 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
            3. Log Grain Orientations
          </h4>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
            How a log is cut dictates how the lumber behaves over decades of humidity changes:
          </p>
          
          <ul className="space-y-1.5 text-xs text-charcoal-700 dark:text-cream-300">
            <li className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-amber-500" />
              <span><strong>Quarter-Sawn:</strong> Best stability, zero cupping</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-amber-500" />
              <span><strong>Rift-Sawn:</strong> Ultra-linear vertical grain figure</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-amber-500" />
              <span><strong>Plain-Sawn:</strong> Beautiful cathedral grain flow</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  );
};
