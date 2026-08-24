import { ServiceItem } from '../types';

export const servicesList: ServiceItem[] = [
  {
    id: 'timber-processing',
    title: 'Industrial Timber Processing & Kiln Drying',
    swahiliTitle: 'Uchakataji wa Mbao na Ukaushaji wa Kisasa (Kiln Drying)',
    pageId: 'timber-processing',
    tagline: 'Precision Sawmilling, Computerized Thermal Kiln Curing & Vacuum Pressure Treatment',
    description: 'Transforming ethically harvested raw timber logs into high-grade, dimensionally stable architectural lumber through computerized band sawmills, thermal steam kilns, and vacuum-pressure chemical treatment vessels.',
    machinery: [
      'Heavy-duty automated band sawmills with laser alignment guides',
      'Computerized dehumidification & steam heat kiln chambers (120m³ capacity)',
      'High-pressure vacuum chemical impregnation autoclave (CCA / Boron / Tanalith-E)',
      'Electronic digital moisture core pin & non-destructive RF scanners'
    ],
    tolerances: 'Cross-sectional accuracy within ±0.5mm; Moisture content dialed to 10% ± 2%',
    turnaround: 'Continuous daily stock production; Custom kiln batch turnaround in 10–14 days',
    processSteps: [
      {
        stepNumber: '01',
        title: 'Log Selection & Ultrasonic Scanning',
        description: 'Every incoming log is inspected for grain orientation, heartwood density, and core defects to determine the optimum cut pattern (quarter-sawn, rift-sawn, or plain-sawn).'
      },
      {
        stepNumber: '02',
        title: 'High-Tension Primary Breakdown',
        description: 'Heavy industrial band saws slice raw logs with ultra-thin kerf blades, minimizing wood fiber loss and ensuring square, true faces.'
      },
      {
        stepNumber: '03',
        title: 'Computerized Kiln Curing',
        description: 'Timber is stacked with precision spacing stickers and subjected to scientific temperature and humidity curves over 2 to 4 weeks to relieve internal fiber stresses.'
      },
      {
        stepNumber: '04',
        title: 'Vacuum Pressure Preservation',
        description: 'For structural and exterior woods, timber enters deep vacuum autoclaves where preservative salts penetrate deep into the sapwood cell walls.'
      }
    ],
    applications: ['Structural lumber for major construction projects', 'Joinery timber for luxury residential developments', 'Export-ready containerized timber bundles'],
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'wood-cutting',
    title: 'Precision Wood Cutting, Planing & Sizing',
    swahiliTitle: 'Ukataji na Upigaji Randa wa Mbao kwa Usahihi Mkubwa',
    pageId: 'wood-cutting',
    tagline: 'Four-Sided Planing (S4S), Custom Molding Profiles & CNC Dimensional Sizing',
    description: 'Delivering millimeter-precise cuts and velvet-smooth surfaces. From standard architectural dimensional lumber to complex tongue-and-groove, shiplap, and crown molding profiles.',
    machinery: [
      '6-Spindle industrial 4-side planer molders (Weinig standard)',
      'Multi-rip precision gang saws for rapid uniform board cutting',
      'Radial arm precision crosscut and compound miter cutting stations',
      'Industrial wide-belt contact sanders with grit range 60 to 320'
    ],
    tolerances: 'Planing squareness 90° ±0.1°; Linear dimension tolerance ±0.3mm',
    turnaround: 'Same-day to 48-hour delivery on standard sizing orders',
    processSteps: [
      {
        stepNumber: '01',
        title: 'CAD Cutting Schedule Import',
        description: 'Customer cut lists or architectural drawings are fed into our timber yield optimization software to maximize yield and eliminate job-site waste.'
      },
      {
        stepNumber: '02',
        title: 'Four-Sided Planing (S4S)',
        description: 'Rough sawn lumber passes through multi-head spindle planers simultaneously flattening the top, bottom, and both edges to exact uniform thickness.'
      },
      {
        stepNumber: '03',
        title: 'Precision Profile Milling',
        description: 'High-speed carbide tooling mills custom architectural details: T&G, chamfers, bullnoses, rebate grooves, or custom radius corners.'
      },
      {
        stepNumber: '04',
        title: 'Bundle Strapping & Color Coding',
        description: 'Finished pieces are end-waxed, sorted by dimension and project zone, strapped with edge protectors, and clearly labeled for immediate on-site assembly.'
      }
    ],
    applications: ['Architectural wall paneling and T&G ceilings', 'Custom window and door jambs', 'Ready-to-assemble structural roof truss components'],
    image: 'https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'furniture-carpentry',
    title: 'Bespoke Luxury Furniture & Master Carpentry',
    swahiliTitle: 'Utengenezaji wa Samani za Kifahari na Useremala wa Kisasa',
    pageId: 'furniture-carpentry',
    tagline: 'Handcrafted Heritage Furniture, Live-Edge Centerpieces & Architectural Woodwork',
    description: 'Where centuries of African woodworking traditions merge with contemporary architectural aesthetics. Our master artisans handcraft custom solid hardwood furniture, architectural pergolas, and luxury interior fittings.',
    machinery: [
      'Hand-tuned traditional Japanese & European bench joinery tools',
      'Industrial heavy spindle shapers and mortise-tenon slotting units',
      'Vacuum press veneer and curved lamination benches',
      'Dust-free spray booth for hand-rubbed Danish oils, satin polyurethanes & natural hardwax'
    ],
    tolerances: 'Hand-fitted traditional mortise & tenon joints, dovetails with zero mechanical play',
    turnaround: '3 to 6 weeks for custom bespoke commissions with milestone photo updates',
    processSteps: [
      {
        stepNumber: '01',
        title: 'Concept & Grain Matching',
        description: 'We collaborate with interior designers and homeowners to hand-select boards with matching figure, flowing wood grain, and complementary color harmonies.'
      },
      {
        stepNumber: '02',
        title: 'Traditional Joinery Construction',
        description: 'Pieces are constructed using interlocking wooden joinery (mortise-and-tenon, butterfly keys, sliding dovetails) allowing the solid wood to breathe without cracking.'
      },
      {
        stepNumber: '03',
        title: 'Hand-Sculpting & Sanding',
        description: 'Surfaces and edges are hand-scraped, planed, and sanded through progressive grits up to 400 for a glass-smooth tactile finish.'
      },
      {
        stepNumber: '04',
        title: 'Multi-Layer Protective Finishing',
        description: 'Finishes are applied in climate-controlled booths using non-toxic botanical oils, marine-grade protective polyurethanes, or natural beeswax.'
      }
    ],
    applications: ['Executive dining tables and luxury boardroom installations', 'Solid hardwood entrance portals and pivot doors', 'High-end safari lodge custom interior packages'],
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bulk-wholesale',
    title: 'Bulk Commercial Supply & Contractor Logistics',
    swahiliTitle: 'Ugavi wa Jumla kwa Wakandarasi na Miradi Mikubwa',
    pageId: 'bulk-wholesale',
    tagline: 'Direct-From-Sawmill Wholesale Rates, Heavy Logistics Fleet & Export Certification',
    description: 'Providing large-scale construction firms, real estate developers, and international timber exporters with guaranteed volume supply, standardized batch certification, and direct job-site flatbed transport.',
    machinery: [
      'Heavy crane & telehandler log loading infrastructure',
      'Fleet of heavy-duty flatbed crane trucks for direct site delivery',
      'Containerized packing & fumigation phytosanitary facility for export',
      'Automated batch tallying and barcode inventory logistics system'
    ],
    tolerances: 'Guaranteed 100% volume fulfillment according to certified cubic meter grading tallies',
    turnaround: 'Scheduled multi-truck delivery timelines coordinated with contractor project phases',
    processSteps: [
      {
        stepNumber: '01',
        title: 'Bill of Quantities (BOQ) Analysis',
        description: 'Our timber estimating engineers review structural engineering schedules and BOQ line items to prepare volume optimizations and fixed commercial price locks.'
      },
      {
        stepNumber: '02',
        title: 'Dedicated Mill Production Run',
        description: 'Bulk orders are assigned dedicated saw lines and reserved kiln schedules to ensure single-origin consistency across the entire project lifecycle.'
      },
      {
        stepNumber: '03',
        title: 'Batch Quality Audit & Phytosanitary Certification',
        description: 'Certified inspectors tally every bundle, verify moisture thresholds, and issue compliance documentation (TFS permits, SABS/TBS grading, phytosanitary clearance).'
      },
      {
        stepNumber: '04',
        title: 'Phased On-Site Crane Offloading',
        description: 'Deliveries arrive synchronized with your construction phases, placed directly on site with hydraulic crane offloaders.'
      }
    ],
    applications: ['Commercial high-rise roofing and formwork', 'Large housing estate framing contracts', 'International containerized hardwood and softwood exports'],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80'
  }
];
