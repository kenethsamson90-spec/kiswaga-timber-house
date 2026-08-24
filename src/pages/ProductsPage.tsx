import React, { useState } from 'react';
import { PageId, ProductItem } from '../types';
import { PageHero } from '../components/common/PageHero';
import { productsList } from '../data/productsData';
import { Search, Filter, ArrowRight, ArrowUpRight, CheckCircle2, Box, Send } from 'lucide-react';

interface ProductsPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ navigateTo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Hardwood Timber',
    'Softwood Timber',
    'Wood Products',
    'Custom Wood Orders'
  ];

  const grades = [
    'All',
    'Grade A Select',
    'Structural Grade 1',
    'Commercial Joinery',
    'Kiln-Dried Architectural'
  ];

  const filteredProducts = productsList.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesGrade = selectedGrade === 'All' || product.grade === selectedGrade;
    const matchesSearch = 
      searchQuery === '' ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.dimensions.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesGrade && matchesSearch;
  });

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Architectural Timber Catalog"
        swahiliBadge="Bidhaa Zetu Bora"
        title="Certified Hardwoods, Structural Softwoods & Wood Products"
        subtitle="Kiln-cured, precision-planed, and graded to rigorous international standards."
        description="Browse our comprehensive inventory of sustainably harvested African Teak (Mninga), African Mahogany, structural pine, decking, T&G ceiling lining, and bespoke custom orders."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Products' }]}
        actions={
          <button onClick={() => navigateTo('custom-orders')} className="btn-gold text-xs px-6 py-3.5">
            <span>Custom Dimension Orders</span>
            <ArrowRight size={14} />
          </button>
        }
      />

      {/* Main Catalog & Filter Suite */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Filter Controls Bar (Rule 12) */}
        <div className="glass-card p-6 border border-charcoal-200 dark:border-charcoal-800 space-y-4 shadow-xl">
          
          {/* Top Row: Search + Category Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, sizes, species..."
                className="luxury-input text-xs pl-9 pr-4 py-2.5"
              />
              <Search size={16} className="absolute left-3 top-3 text-charcoal-400" />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-sm'
                      : 'bg-cream-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-300 hover:bg-cream-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Bottom Row: Grade Selector & Stats */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-charcoal-200 dark:border-charcoal-800 text-xs text-charcoal-600 dark:text-cream-300">
            <div className="flex items-center gap-2">
              <span className="font-bold uppercase tracking-wider text-[11px] text-wood-600 dark:text-amber-400">
                Timber Grade Filter:
              </span>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="bg-cream-100 dark:bg-charcoal-800 border border-charcoal-300 dark:border-charcoal-700 text-xs px-3 py-1 text-charcoal-900 dark:text-cream-100 focus:outline-none"
              >
                {grades.map(g => (
                  <option key={g} value={g} className="bg-white dark:bg-charcoal-900">
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="font-mono text-xs text-charcoal-500 dark:text-charcoal-400">
              Showing {filteredProducts.length} certified timber items
            </div>
          </div>

        </div>

        {/* Products Grid (Rule 10) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="glass-card glass-card-hover flex flex-col justify-between overflow-hidden border border-charcoal-200 dark:border-charcoal-800 group"
            >
              {/* Product Visual */}
              <div className="relative h-64 overflow-hidden bg-charcoal-950">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                
                <div className="absolute top-3 left-3 bg-charcoal-950/85 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono font-bold text-amber-400 border border-wood-500/40">
                  {product.grade}
                </div>

                <div className="absolute top-3 right-3 bg-forest-900/90 text-forest-200 px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                  {product.category}
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-cream-50">
                  <span className="text-xs uppercase font-bold tracking-wider text-wood-300 block">
                    {product.species}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="space-y-1">
                    {product.swahiliTitle && (
                      <span className="text-[11px] font-sans text-wood-600 dark:text-amber-400 font-medium block">
                        {product.swahiliTitle}
                      </span>
                    )}
                    <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                      {product.title}
                    </h3>
                  </div>

                  <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                    {product.description}
                  </p>

                  <div className="p-3 bg-cream-100/70 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-[11px] font-mono space-y-1">
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Dimensions:</span>
                      <span className="font-bold text-charcoal-900 dark:text-cream-100">{product.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Moisture:</span>
                      <span className="font-bold text-forest-700 dark:text-forest-400">{product.moistureContent}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block">
                      Key Highlights:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] text-charcoal-700 dark:text-cream-300">
                      {product.features.map(f => (
                        <div key={f} className="flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-amber-500 shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA Actions */}
                <div className="pt-4 border-t border-charcoal-200 dark:border-charcoal-800 space-y-2">
                  <button
                    onClick={() => navigateTo('quote', { 
                      species: product.species, 
                      dimensions: product.dimensions 
                    })}
                    className="btn-gold w-full text-xs py-3 flex items-center justify-center gap-1.5"
                  >
                    <span>Request Custom Quote (Omba Bei)</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Direct Custom Cutting Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="badge-swahili">Ukataji Maalum wa Mbao</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
              Need Custom Cross-Sections or Non-Standard Spans?
            </h3>
            <p className="text-xs sm:text-sm text-cream-300 font-light leading-relaxed">
              We cut, plane, and kiln-cure bespoke timber dimensions up to 8.0 meters in continuous length according to your architectural CAD drawings.
            </p>
          </div>
          <button
            onClick={() => navigateTo('custom-orders')}
            className="btn-gold text-xs px-8 py-4 shrink-0"
          >
            <span>Configure Custom Order</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

    </div>
  );
};
