import React, { useState } from 'react';
import { Calculator, ArrowRight, Info, Scale, Box, Layers, RefreshCw, Send, Check } from 'lucide-react';
import { timberSpeciesList } from '../../data/timberData';
import { PageId } from '../../types';

interface TimberCalculatorProps {
  navigateTo?: (page: PageId, params?: Record<string, string>) => void;
  compact?: boolean;
}

export const TimberCalculator: React.FC<TimberCalculatorProps> = ({
  navigateTo,
  compact = false,
}) => {
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>('mninga');
  
  // Metric Inputs (mm for thickness/width, meters for length)
  const [thicknessMm, setThicknessMm] = useState<number>(50); // 2 inches = 50mm
  const [widthMm, setWidthMm] = useState<number>(150); // 6 inches = 150mm
  const [lengthM, setLengthM] = useState<number>(4.0); // 4 meters
  const [quantity, setQuantity] = useState<number>(20);

  // Imperial Inputs (inches for thickness/width, feet for length)
  const [thicknessIn, setThicknessIn] = useState<number>(2);
  const [widthIn, setWidthIn] = useState<number>(6);
  const [lengthFt, setLengthFt] = useState<number>(12);

  const selectedSpecies = timberSpeciesList.find(s => s.id === selectedSpeciesId) || timberSpeciesList[0];

  // Computations
  let totalCubicMeters = 0;
  let totalBoardFeet = 0;
  let totalWeightKg = 0;
  let singlePieceVolumeM3 = 0;

  if (unitSystem === 'metric') {
    const t_m = thicknessMm / 1000;
    const w_m = widthMm / 1000;
    singlePieceVolumeM3 = t_m * w_m * lengthM;
    totalCubicMeters = singlePieceVolumeM3 * quantity;
    // 1 m3 ≈ 423.776 board feet
    totalBoardFeet = totalCubicMeters * 423.776;
    totalWeightKg = totalCubicMeters * selectedSpecies.density;
  } else {
    // Board feet formula: (Thickness in inches * Width in inches * Length in feet) / 12 * quantity
    const singleBoardFeet = (thicknessIn * widthIn * lengthFt) / 12;
    totalBoardFeet = singleBoardFeet * quantity;
    totalCubicMeters = totalBoardFeet / 423.776;
    totalWeightKg = totalCubicMeters * selectedSpecies.density;
  }

  const handleExportToQuote = () => {
    if (navigateTo) {
      navigateTo('quote', {
        species: selectedSpecies.name,
        dimensions: unitSystem === 'metric' 
          ? `${thicknessMm}mm x ${widthMm}mm x ${lengthM}m` 
          : `${thicknessIn}" x ${widthIn}" x ${lengthFt}ft`,
        quantity: String(quantity),
        volume: totalCubicMeters.toFixed(3),
      });
    }
  };

  return (
    <div className={`glass-card p-6 sm:p-8 lg:p-10 border border-charcoal-200 dark:border-charcoal-800 ${compact ? 'shadow-lg' : 'shadow-2xl'}`}>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 dark:border-charcoal-800 pb-6 mb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="badge-swahili">Kikokotoo cha Ujazo</span>
            <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
              Interactive Estimator
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif text-charcoal-900 dark:text-cream-50 font-semibold">
            Precision Timber Volume & Weight Calculator
          </h3>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Compute cubic meters ($m^3$), board feet, and transport weight based on certified wood density.
          </p>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center bg-cream-200/80 dark:bg-charcoal-800 p-1 border border-charcoal-300 dark:border-charcoal-700 shrink-0">
          <button
            onClick={() => setUnitSystem('metric')}
            className={`px-4 py-1.5 text-xs uppercase font-bold tracking-wider transition-all ${
              unitSystem === 'metric'
                ? 'bg-wood-700 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-sm'
                : 'text-charcoal-700 dark:text-cream-300 hover:text-charcoal-950'
            }`}
          >
            Metric (mm / m / m³)
          </button>
          <button
            onClick={() => setUnitSystem('imperial')}
            className={`px-4 py-1.5 text-xs uppercase font-bold tracking-wider transition-all ${
              unitSystem === 'imperial'
                ? 'bg-wood-700 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-sm'
                : 'text-charcoal-700 dark:text-cream-300 hover:text-charcoal-950'
            }`}
          >
            Imperial (in / ft / BF)
          </button>
        </div>
      </div>

      {/* Main Grid: Inputs vs Real-time Output Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Species Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 dark:text-cream-200">
              Select Timber Species (Aina ya Mbao):
            </label>
            <select
              value={selectedSpeciesId}
              onChange={(e) => setSelectedSpeciesId(e.target.value)}
              className="luxury-input text-sm cursor-pointer"
            >
              {timberSpeciesList.map(species => (
                <option key={species.id} value={species.id} className="bg-white dark:bg-charcoal-900">
                  {species.name} — Density: {species.density} kg/m³ ({species.category})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-wood-600 dark:text-amber-400 font-mono">
              Selected: {selectedSpecies.botanicalName} • Natural Durability: {selectedSpecies.durability}
            </p>
          </div>

          {/* Dimension Inputs */}
          {unitSystem === 'metric' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Thickness */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Thickness (Unene - mm)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={10}
                    max={500}
                    step={5}
                    value={thicknessMm}
                    onChange={(e) => setThicknessMm(Number(e.target.value))}
                    className="luxury-input text-sm pr-10 font-mono font-semibold"
                  />
                  <span className="absolute right-3 top-3.5 text-xs text-charcoal-400 font-mono">mm</span>
                </div>
                <span className="text-[10px] text-charcoal-400">e.g. 50mm = 2"</span>
              </div>

              {/* Width */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Width (Upana - mm)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={20}
                    max={1200}
                    step={10}
                    value={widthMm}
                    onChange={(e) => setWidthMm(Number(e.target.value))}
                    className="luxury-input text-sm pr-10 font-mono font-semibold"
                  />
                  <span className="absolute right-3 top-3.5 text-xs text-charcoal-400 font-mono">mm</span>
                </div>
                <span className="text-[10px] text-charcoal-400">e.g. 150mm = 6"</span>
              </div>

              {/* Length */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Length (Urefu - m)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={0.5}
                    max={12.0}
                    step={0.1}
                    value={lengthM}
                    onChange={(e) => setLengthM(Number(e.target.value))}
                    className="luxury-input text-sm pr-8 font-mono font-semibold"
                  />
                  <span className="absolute right-3 top-3.5 text-xs text-charcoal-400 font-mono">m</span>
                </div>
                <span className="text-[10px] text-charcoal-400">e.g. 3.6m or 4.0m</span>
              </div>

            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Thickness in */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Thickness (Inches)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={0.5}
                    max={20}
                    step={0.25}
                    value={thicknessIn}
                    onChange={(e) => setThicknessIn(Number(e.target.value))}
                    className="luxury-input text-sm pr-8 font-mono font-semibold"
                  />
                  <span className="absolute right-3 top-3.5 text-xs text-charcoal-400 font-mono">in</span>
                </div>
              </div>

              {/* Width in */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Width (Inches)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    max={48}
                    step={0.5}
                    value={widthIn}
                    onChange={(e) => setWidthIn(Number(e.target.value))}
                    className="luxury-input text-sm pr-8 font-mono font-semibold"
                  />
                  <span className="absolute right-3 top-3.5 text-xs text-charcoal-400 font-mono">in</span>
                </div>
              </div>

              {/* Length ft */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Length (Feet)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    max={40}
                    step={1}
                    value={lengthFt}
                    onChange={(e) => setLengthFt(Number(e.target.value))}
                    className="luxury-input text-sm pr-8 font-mono font-semibold"
                  />
                  <span className="absolute right-3 top-3.5 text-xs text-charcoal-400 font-mono">ft</span>
                </div>
              </div>

            </div>
          )}

          {/* Quantity Slider & Input */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-charcoal-800 dark:text-cream-200">
              <span>Quantity (Idadi ya Mbao):</span>
              <span className="font-mono text-base text-wood-600 dark:text-amber-400">
                {quantity} Pieces
              </span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={1}
                max={500}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full h-2 bg-cream-300 dark:bg-charcoal-700 rounded-lg appearance-none cursor-pointer accent-wood-600 dark:accent-amber-400"
              />
              <input
                type="number"
                min={1}
                max={5000}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-24 luxury-input text-sm text-center font-mono font-bold"
              />
            </div>
          </div>

          {/* Educational Formula Note */}
          <div className="p-4 bg-cream-100/70 dark:bg-charcoal-950 border-l-2 border-amber-500 text-[11px] text-charcoal-700 dark:text-cream-300 space-y-1">
            <div className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-wood-700 dark:text-amber-400">
              <Info size={14} />
              <span>Scientific Formula Breakdown</span>
            </div>
            <p className="font-mono text-[10px]">
              Volume = ({thicknessMm}mm / 1000) × ({widthMm}mm / 1000) × {lengthM}m × {quantity} pcs = <strong className="text-charcoal-900 dark:text-cream-100">{totalCubicMeters.toFixed(4)} m³</strong>
            </p>
            <p className="text-[10px] text-charcoal-500 dark:text-charcoal-400 font-light">
              *Calculations represent nominal volume. Precision planer dressing (S4S) standard tolerance is ±0.5mm.
            </p>
          </div>

        </div>

        {/* Right Output Dashboard (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-forest-950 text-cream-50 border border-forest-800 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Glow */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="border-b border-forest-800/80 pb-4">
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">
                Calculated Timber Yield
              </span>
              <h4 className="text-xl font-serif font-medium text-cream-50">
                Specification Summary
              </h4>
            </div>

            {/* Metric 1: Total Cubic Meters */}
            <div className="space-y-1">
              <div className="text-[11px] uppercase tracking-wider text-cream-300 flex items-center gap-1.5">
                <Box size={14} className="text-amber-400" />
                <span>Total Volume (Cubic Meters):</span>
              </div>
              <div className="text-3xl sm:text-4xl font-serif font-bold text-amber-400 tracking-tight">
                {totalCubicMeters.toFixed(3)} <span className="text-lg font-sans font-light text-cream-200">m³</span>
              </div>
            </div>

            {/* Metric 2: Board Feet & Weight */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-forest-900">
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-cream-300 flex items-center gap-1">
                  <Layers size={13} className="text-amber-400" />
                  <span>Board Feet:</span>
                </div>
                <div className="text-xl font-mono font-bold text-cream-100">
                  {Math.round(totalBoardFeet).toLocaleString()} <span className="text-xs font-sans text-cream-400">BF</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-cream-300 flex items-center gap-1">
                  <Scale size={13} className="text-amber-400" />
                  <span>Est. Weight:</span>
                </div>
                <div className="text-xl font-mono font-bold text-cream-100">
                  {Math.round(totalWeightKg).toLocaleString()} <span className="text-xs font-sans text-cream-400">kg</span>
                </div>
              </div>
            </div>

            {/* Species badge */}
            <div className="p-3 bg-forest-900/60 border border-forest-700/60 text-xs text-cream-200 space-y-1">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-amber-400 font-bold uppercase">{selectedSpecies.name}</span>
                <span className="font-mono">{selectedSpecies.density} kg/m³</span>
              </div>
              <p className="text-[10px] text-cream-300 font-light">
                {selectedSpecies.moistureEquilibrium} • {selectedSpecies.durability}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-6 mt-6 border-t border-forest-800/80 relative z-10">
            {navigateTo && (
              <button
                onClick={handleExportToQuote}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-charcoal-950 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98"
              >
                <Send size={15} />
                <span>Transfer to Custom Quote (Omba Bei)</span>
              </button>
            )}

            <p className="text-center text-[10px] text-cream-400 font-light">
              *Need non-standard sizing or containerized export? Contact our timber desk.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
