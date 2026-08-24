import React from 'react';
import Seo from '../components/common/Seo';
import { 
  ArrowRight, ShieldCheck, TreePine, Sparkles, Award, 
  Layers, CheckCircle2, PhoneCall, ChevronDown, Send, ArrowUpRight
} from 'lucide-react';
import { PageId } from '../types';
import { TimberJourney } from '../components/interactive/TimberJourney';
import { TimberShowcase } from '../components/interactive/TimberShowcase';
import { RawToRefinedSlider } from '../components/interactive/RawToRefinedSlider';
import { TimberCalculator } from '../components/interactive/TimberCalculator';
import { MeasurementGuide } from '../components/interactive/MeasurementGuide';
import { DepotMap } from '../components/interactive/DepotMap';
import { productsList } from '../data/productsData';
import { projectsList } from '../data/projectsData';
import { testimonialsList } from '../data/testimonialsData';

interface HomePageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
  const featuredProducts = productsList.slice(0, 4);
  const featuredProjects = projectsList.slice(0, 3);

  return (
    <div className="space-y-24 sm:space-y-32">
      <Seo
        title="Home — Kiswaga Timber House"
        description="Kiswaga Timber House supplies premium sustainably-sourced African timber, precision sawmill services, and bespoke architectural woodcraft."
        path="/"
        image="/assets/social/home-og.jpg"
      />
      
      {/* 1. CINEMATIC HERO EXPERIENCE (Rules 4, 5) */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-charcoal-950 text-cream-50 overflow-hidden pt-24 pb-16">
        
        {/* Background Visual Composition */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=2000&q=85"
            alt="Kiswaga Timber House sawmilling and African luxury timber"
            className="w-full h-full object-cover object-center filter brightness-[0.38] scale-105 transition-transform duration-1000"
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/40" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 flex flex-col justify-between min-h-[75vh]">
          
          {/* Top Brand Tagline */}
          <div className="space-y-3 animate-reveal">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge-swahili">
                Mbao Bora za Asili ya Tanzania
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-sans font-bold tracking-[0.25em] uppercase text-amber-400">
                <Sparkles size={14} />
                LUXURY TIMBER × AFRICAN NATURE × MODERN ARCHITECTURE
              </span>
            </div>
          </div>

          {/* Main Hero Headline (Rule 4) */}
          <div className="space-y-6 max-w-4xl py-6 animate-reveal">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-cream-50 leading-[1.04] tracking-tight">
              TIMBER WITH CHARACTER. <br />
              <span className="text-amber-400 font-serif italic">BUILT FOR GENERATIONS.</span>
            </h1>

            <p className="text-base sm:text-xl text-cream-200 font-light leading-relaxed max-w-2xl">
              From sustainably managed East African forests to precision-kiln dried architectural lumber, bespoke live-edge centerpieces, and heavy structural timber.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => navigateTo('quote')}
                className="btn-gold text-xs sm:text-sm px-8 py-4 shadow-wood-glow flex items-center gap-2"
              >
                <span>Request a Custom Quote (Omba Bei)</span>
                <ArrowRight size={16} />
              </button>
              
              <button
                onClick={() => navigateTo('products')}
                className="btn-outline text-xs sm:text-sm px-8 py-4 border-cream-300/40 text-cream-100 hover:bg-cream-100 hover:text-charcoal-950"
              >
                <span>Explore Timber Catalog</span>
              </button>
            </div>
          </div>

          {/* Bottom Hero Trust Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-charcoal-800/80 text-xs text-cream-300">
            <div className="space-y-0.5">
              <span className="font-mono text-xl sm:text-2xl font-bold text-amber-400 block">10% - 12%</span>
              <span className="text-[11px] text-cream-400 font-light">Kiln-Dried Moisture Stabilized</span>
            </div>
            <div className="space-y-0.5">
              <span className="font-mono text-xl sm:text-2xl font-bold text-amber-400 block">100% Legal</span>
              <span className="text-[11px] text-cream-400 font-light">TFS Certified Concessions</span>
            </div>
            <div className="space-y-0.5">
              <span className="font-mono text-xl sm:text-2xl font-bold text-amber-400 block">±0.5mm</span>
              <span className="text-[11px] text-cream-400 font-light">Precision S4S Planing Tolerance</span>
            </div>
            <div className="space-y-0.5">
              <span className="font-mono text-xl sm:text-2xl font-bold text-amber-400 block">8+ Species</span>
              <span className="text-[11px] text-cream-400 font-light">African Teak, Mahogany, Cedar</span>
            </div>
          </div>

        </div>

      </section>

      {/* 2. EDITORIAL BRAND INTRODUCTION (Rule 7) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="badge-swahili">Kutoka Msituni Hadi Kazi Iliyokamilika</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-charcoal-900 dark:text-cream-50 leading-tight">
                From forest to finished architectural form.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              Every majestic building, heirloom dining table, or expansive oceanfront deck began centuries ago in the deep heart of the African forest. At <strong className="font-semibold text-charcoal-950 dark:text-cream-50">Kiswaga Timber House</strong>, we do not merely process wood; we honor the life and soul of every harvested tree.
            </p>

            <p className="text-sm sm:text-base text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              We bridge the profound connection between <strong className="text-wood-700 dark:text-amber-400 font-medium">Tree → Timber → Precision Craftsmanship → Finished Architecture</strong>. By combining licensed sustainable harvesting with computerized steam kilns and master joiners, we supply lumber that stands unyielding against the tropical elements.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => navigateTo('our-story')}
                className="btn-wood text-xs px-6 py-3.5"
              >
                <span>Read Our Heritage Story</span>
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => navigateTo('quality-standards')}
                className="btn-outline text-xs px-6 py-3.5"
              >
                <span>6-Stage Quality Assurance</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 border border-charcoal-300 dark:border-charcoal-700 shadow-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80"
                alt="Wood grain detail of African Teak"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-cream-50 space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  African Teak (Mninga)
                </span>
                <p className="text-xs text-cream-200 font-light">
                  Natural durability Class 1 with dense interlocked golden fibers.
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-forest-950 text-cream-50 p-4 border border-wood-500/40 shadow-2xl max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <ShieldCheck size={28} className="text-amber-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider block">Zero Compromise</span>
                  <span className="text-[11px] text-cream-300 font-light">Scientific core moisture testing on every dispatch.</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SIGNATURE TIMBER JOURNEY (Rule 8) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TimberJourney navigateTo={navigateTo} />
      </section>

      {/* 4. INTERACTIVE TIMBER SHOWCASE (Rule 9) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TimberShowcase navigateTo={navigateTo} />
      </section>

      {/* 5. INTERACTIVE BEFORE/AFTER SLIDER: FROM RAW TO REFINED (Rule 19) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RawToRefinedSlider />
      </section>

      {/* 6. FEATURED PRODUCTS CATALOG (Rules 10, 11) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="badge-swahili">Bidhaa Zetu Bora</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Featured Architectural Timber & Wood Products
            </h2>
          </div>
          <button
            onClick={() => navigateTo('products')}
            className="text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0"
          >
            <span>View All Products</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <div
              key={product.id}
              className="glass-card glass-card-hover flex flex-col justify-between overflow-hidden border border-charcoal-200 dark:border-charcoal-800 group"
            >
              {/* Product Image */}
              <div className="relative h-56 overflow-hidden bg-charcoal-900">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono font-bold text-amber-400 border border-wood-500/30">
                  {product.grade}
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-cream-50">
                  <span className="text-[10px] uppercase font-bold text-wood-300 block">
                    {product.species}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light line-clamp-2">
                    {product.description}
                  </p>
                  <div className="text-[11px] font-mono text-wood-700 dark:text-amber-400 font-medium">
                    Dim: {product.dimensions}
                  </div>
                </div>

                <div className="pt-3 border-t border-charcoal-200 dark:border-charcoal-800 space-y-2">
                  <div className="text-[10px] text-charcoal-500 dark:text-charcoal-400 font-semibold uppercase">
                    Moisture: {product.moistureContent}
                  </div>
                  <button
                    onClick={() => navigateTo('quote', { species: product.species, dimensions: product.dimensions })}
                    className="w-full py-2.5 bg-forest-950 text-cream-50 dark:bg-charcoal-800 dark:hover:bg-amber-500 dark:hover:text-charcoal-950 hover:bg-forest-900 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE TIMBER CALCULATOR (Rule 13) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TimberCalculator navigateTo={navigateTo} />
      </section>

      {/* 8. TIMBER MEASUREMENT EDUCATION (Rule 14) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MeasurementGuide />
      </section>

      {/* 9. SELECTED ARCHITECTURAL PROJECTS (Rule 18) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="badge-swahili">Miradi Iliyokamilika</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Architectural Storytelling: Challenge to Masterpiece
            </h2>
          </div>
          <button
            onClick={() => navigateTo('projects')}
            className="text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400 hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Explore All Projects</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProjects.map(project => (
            <div 
              key={project.id}
              className="glass-card flex flex-col justify-between overflow-hidden border border-charcoal-200 dark:border-charcoal-800 group"
            >
              <div className="relative h-64 overflow-hidden bg-charcoal-950">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent" />
                
                <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-400 border border-wood-500/40">
                  {project.category}
                </div>

                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] text-cream-300 font-mono block">
                    {project.location} • {project.year}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-cream-50 mt-0.5">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-wood-600 dark:text-amber-400 block">
                      Architectural Challenge:
                    </span>
                    <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light line-clamp-3 mt-1">
                      {project.challenge}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-forest-700 dark:text-forest-400 block">
                      Timber Sourced:
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {project.materialsUsed.map(mat => (
                        <span key={mat} className="text-[10px] bg-cream-200 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-200 px-2 py-0.5">
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('project-details')}
                  className="w-full py-3 bg-cream-200 dark:bg-charcoal-800 hover:bg-wood-700 hover:text-white dark:hover:bg-amber-500 dark:hover:text-charcoal-950 text-charcoal-900 dark:text-cream-100 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. VERIFIED TESTIMONIALS (Rule 29) */}
      <section className="bg-forest-950 text-cream-50 py-20 px-4 sm:px-6 lg:px-8 border-y border-forest-900/60">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="badge-swahili">Ushuhuda wa Wateja</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-cream-50">
              Trusted by Leading Architects, Engineers & Master Builders
            </h2>
            <p className="text-xs text-cream-300 font-light">
              Verified testimonials from landmark projects across Tanzania, Zanzibar, and East Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsList.slice(0, 2).map(t => (
              <div 
                key={t.id}
                className="p-8 bg-charcoal-900/80 border border-wood-500/30 space-y-6 shadow-2xl relative"
              >
                <div className="text-4xl text-amber-400 font-serif leading-none">“</div>
                <p className="text-sm sm:text-base text-cream-100 font-serif italic leading-relaxed">
                  {t.quote}
                </p>
                <div className="pt-4 border-t border-charcoal-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-cream-50">
                      {t.clientName}
                    </h4>
                    <span className="text-xs text-amber-400 font-light block">
                      {t.role} • {t.company}
                    </span>
                    <span className="text-[11px] text-cream-400 font-mono">
                      Project: {t.project} ({t.location})
                    </span>
                  </div>
                  <div className="text-amber-400 text-sm font-mono font-bold">
                    ★ ★ ★ ★ ★
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => navigateTo('testimonials')}
              className="btn-outline text-xs px-8 py-3.5 border-cream-300/40 text-cream-100 hover:bg-cream-100 hover:text-charcoal-950"
            >
              <span>View All Client Reviews & Case Testimonials</span>
            </button>
          </div>

        </div>
      </section>

      {/* 11. INTERACTIVE LIVE LOCATION & DEPOT MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DepotMap />
      </section>

      {/* 12. FINAL LUXURY CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-14 lg:p-20 bg-charcoal-950 text-cream-50 border border-wood-500/40 shadow-2xl relative overflow-hidden text-center space-y-8">
          
          <div className="space-y-3 max-w-3xl mx-auto relative z-10">
            <span className="editorial-sub text-amber-400 font-bold">
              BUILD WITH GENERATIONAL ENDURANCE
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-cream-50 leading-tight">
              Bring the Dignity of African Timber to Your Architectural Vision.
            </h2>
            <p className="text-sm sm:text-base text-cream-200 font-light leading-relaxed pt-2">
              Whether you require containerized structural lumber for commercial construction or a single-slab live-edge dining table, our wood technologists are ready.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10 pt-2">
            <button
              onClick={() => navigateTo('quote')}
              className="btn-gold text-xs sm:text-sm px-10 py-4 shadow-wood-glow flex items-center gap-2"
            >
              <span>Request Custom Quote (Omba Bei Sasa)</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="btn-outline text-xs sm:text-sm px-8 py-4 border-cream-300/40 text-cream-100 hover:bg-cream-100 hover:text-charcoal-950 flex items-center gap-2"
            >
              <PhoneCall size={16} />
              <span>Contact Sawmill Depots</span>
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
