import { TimberSpecies } from '../types';

export const timberSpeciesList: TimberSpecies[] = [
  {
    id: 'mninga',
    name: 'African Teak (Mninga)',
    swahiliName: 'Mninga (Mbao ya Mninga)',
    botanicalName: 'Pterocarpus angolensis',
    category: 'Hardwood',
    jankaHardness: 6100, // N
    density: 650, // kg/m³
    durability: 'Class 1 - Very Durable',
    grain: 'Interlocked to wavy, fine texture with stunning golden-bronze luster',
    color: 'Rich golden-brown with dark chocolate streaks and amber highlights',
    workability: 'High',
    moistureEquilibrium: '10% – 12% Kiln-Dried',
    commonUses: [
      'Luxury architectural joinery',
      'High-end dining tables & executive furniture',
      'Exterior decking & pergolas',
      'Marine woodwork & luxury boat fittings',
      'Parquet flooring'
    ],
    description: 'Renowned across East and Central Africa as the king of indigenous hardwoods. Mninga possesses exceptional dimensional stability, high natural resistance to termites and rot, and polishes to a peerless silken luster that deepens gracefully with age.',
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mkangazi',
    name: 'African Mahogany (Mkangazi)',
    swahiliName: 'Mkangazi',
    botanicalName: 'Khaya anthotheca / Khaya senegalensis',
    category: 'Hardwood',
    jankaHardness: 4800,
    density: 570,
    durability: 'Class 2 - Durable',
    grain: 'Straight to roey, ribbon-stripe figure on quarter-sawn surfaces',
    color: 'Deep reddish-brown darkening to a lustrous wine-amber patina',
    workability: 'High',
    moistureEquilibrium: '10% – 12% Kiln-Dried',
    commonUses: [
      'Custom luxury cabinetry',
      'Architectural door frames & solid entry doors',
      'Bespoke interior paneling',
      'Staircases & balustrades',
      'Musical instrument construction'
    ],
    description: 'African Mahogany embodies timeless dignity. Sourced from sustainable concessions, its warm ruby-amber hues and remarkable ease of finishing make it the quintessential wood for heirloom furniture and commanding architectural installations.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'msedere',
    name: 'African Pencil Cedar (Msedere)',
    swahiliName: 'Msedere',
    botanicalName: 'Juniperus procera',
    category: 'Softwood',
    jankaHardness: 3900,
    density: 540,
    durability: 'Class 1 - Very Durable',
    grain: 'Fine, even and straight with distinct aromatic growth rings',
    color: 'Warm reddish-pink heartwood with pale creamy sapwood',
    workability: 'High',
    moistureEquilibrium: '11% Kiln-Dried',
    commonUses: [
      'Aromatic closets & luxury wardrobes',
      'Saunas & spa wellness centers',
      'Exterior weatherboarding & shingles',
      'Ceiling lining & decorative soffits',
      'Pencil & fine craft manufacturing'
    ],
    description: 'Indigenous to the cool highlands of East Africa, African Cedar emits a natural fragrance that repels insects and moths. Naturally resistant to fungus and weather extremes without chemical treatment.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mpingo',
    name: 'African Blackwood (Mpingo)',
    swahiliName: 'Mpingo',
    botanicalName: 'Dalbergia melanoxylon',
    category: 'Hardwood',
    jankaHardness: 16300,
    density: 1250,
    durability: 'Class 1 - Very Durable',
    grain: 'Extremely fine, dense, straight grain with zero porosity',
    color: 'Jet black to deep purplish-ebony with obsidian sheen',
    workability: 'Challenging (High Density)',
    moistureEquilibrium: '8% – 10% Kiln-Dried',
    commonUses: [
      'Luxury inlays & contrasting accent strips',
      'Concert-grade woodwind instruments (clarinets, oboes)',
      'Fine knife handles & bespoke luxury turning',
      'Master jewel boxes & executive desk sets'
    ],
    description: 'One of the densest and most valuable woods on earth. Mpingo sinks in water and finishes to a glass-like marble sheen. Harvested strictly through controlled ethical quotas in Southern Tanzania.',
    image: 'https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mkaratusi',
    name: 'Treated Hardwood Eucalyptus',
    swahiliName: 'Mkaratusi (Nguzo na Mbao)',
    botanicalName: 'Eucalyptus grandis / saligna',
    category: 'Hardwood',
    jankaHardness: 5400,
    density: 680,
    durability: 'Class 2 - Durable',
    grain: 'Straight to moderately interlocked with uniform heavy structure',
    color: 'Pale straw to warm salmon-amber',
    workability: 'Medium',
    moistureEquilibrium: '12% – 14% Kiln-Dried',
    commonUses: [
      'Heavy structural framing & trusses',
      'CCA-treated power & fencing poles',
      'Industrial scaffolding & bridge beams',
      'Heavy-duty transport pallets & formwork'
    ],
    description: 'A structural workhorse of extraordinary load-bearing capacity. When seasoned and vacuum-pressure treated, Eucalyptus delivers unbeatable strength-to-cost ratios for high-stress civil and residential construction.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pine',
    name: 'Kiln-Dried Structural Pine',
    swahiliName: 'Mbao ya Msonobari (Pine)',
    botanicalName: 'Pinus patula / Pinus caribaea',
    category: 'Softwood',
    jankaHardness: 3100,
    density: 460,
    durability: 'Class 3 - Moderately Durable',
    grain: 'Straight grain with clean knots and distinct growth rings',
    color: 'Pale creamy-white to light honey gold',
    workability: 'High',
    moistureEquilibrium: '10% – 12% Kiln-Dried',
    commonUses: [
      'Roof trusses, rafters & purlins',
      'Ceiling battens & brandering',
      'Tongue and Groove ceiling lining',
      'Interior joinery & prefabricated paneling'
    ],
    description: 'Sourced from certified sustainably managed highland plantations. Our pine is scientifically kiln-dried to eliminate warping, pitch bleeding, and moisture shrinkage, making it the preferred choice for modern architectural framing.',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cypress',
    name: 'East African Cypress',
    swahiliName: 'Msaiprasi (Cypress)',
    botanicalName: 'Cupressus lusitanica',
    category: 'Softwood',
    jankaHardness: 3500,
    density: 490,
    durability: 'Class 2 - Durable',
    grain: 'Fine, even texture with straight grain and subtle figure',
    color: 'Pale yellowish-brown with soft golden undertones',
    workability: 'High',
    moistureEquilibrium: '10% – 12% Kiln-Dried',
    commonUses: [
      'Architectural windows and door casings',
      'Decorative wall paneling & cladding',
      'Interior trim, architraves & skirting',
      'Cabinetry carcass & structural framework'
    ],
    description: 'Prized for its stability and clean working qualities. Cypress machines to a smooth finish, takes paints and stains effortlessly, and offers superior moisture resilience compared to standard softwoods.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'meru-oak',
    name: 'Meru Oak / East African Teak',
    swahiliName: 'Mvule / Meru Oak',
    botanicalName: 'Vitex keniensis / Milicia excelsa',
    category: 'Hardwood',
    jankaHardness: 5800,
    density: 640,
    durability: 'Class 1 - Very Durable',
    grain: 'Interlocked with distinctive coarse ribbon figure',
    color: 'Golden olive-brown darkening to dark chocolate brown',
    workability: 'High',
    moistureEquilibrium: '10% Kiln-Dried',
    commonUses: [
      'High-traffic luxury resort flooring',
      'Heavy exterior pergolas and shaded pavilions',
      'Architectural entrance portals',
      'Carved sculptural wall panels'
    ],
    description: 'An architectural icon throughout African hospitality and civic architecture. Exceptional stability in tropical humid climates, impervious to coastal salt air, and unmatched in natural majestic grandeur.',
    image: 'https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1200&q=80',
    textureImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  }
];
