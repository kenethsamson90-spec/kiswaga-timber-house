import React from 'react';
import { PageId } from '../types';
import { TreePine, Compass, ArrowRight, Home, Sparkles } from 'lucide-react';

interface NotFoundPageProps {
  navigateTo: (page: PageId) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigateTo }) => {
  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-charcoal-950 text-cream-50 px-4 sm:px-6 lg:px-8 py-24 relative overflow-hidden">
      
      {/* Background visual */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80"
          alt="Misty African forest"
          className="w-full h-full object-cover filter brightness-[0.25] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-charcoal-950/80" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8 glass-card p-8 sm:p-14 border border-wood-500/30 shadow-2xl bg-charcoal-900/80 backdrop-blur-xl">
        
        <div className="w-16 h-16 bg-forest-900 border border-wood-500/40 text-amber-400 rounded-full flex items-center justify-center mx-auto shadow-wood-glow">
          <Compass size={32} className="animate-spin" style={{ animationDuration: '12s' }} />
        </div>

        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold block">
            ERROR 404 • PATHWAY OBSCURED
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-cream-50 leading-tight">
            Looks like this path got lost in the forest.
          </h1>
          <p className="text-xs sm:text-sm text-cream-300 font-light leading-relaxed max-w-md mx-auto">
            The wood grain trail you followed has led into uncharted canopy. Let us guide you back to our sawmill and timber catalog.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => navigateTo('home')}
            className="btn-gold text-xs px-8 py-3.5 flex items-center gap-2"
          >
            <Home size={15} />
            <span>Back to Home</span>
          </button>
          
          <button
            onClick={() => navigateTo('products')}
            className="btn-outline text-xs px-8 py-3.5 border-cream-300/40 text-cream-100 hover:bg-cream-100 hover:text-charcoal-950 flex items-center gap-2"
          >
            <TreePine size={15} />
            <span>Explore Timber Catalog</span>
          </button>
        </div>

      </div>

    </div>
  );
};
