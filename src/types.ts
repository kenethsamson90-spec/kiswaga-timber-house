export type PageId =
  | 'home'
  | 'about'
  | 'our-story'
  | 'mission-vision'
  | 'team'
  | 'products'
  | 'timber-types'
  | 'hardwood-timber'
  | 'softwood-timber'
  | 'wood-products'
  | 'custom-orders'
  | 'services'
  | 'timber-processing'
  | 'wood-cutting'
  | 'furniture-carpentry'
  | 'bulk-wholesale'
  | 'projects'
  | 'project-details'
  | 'gallery'
  | 'sustainability'
  | 'responsible-sourcing'
  | 'quality-standards'
  | 'why-choose-us'
  | 'testimonials'
  | 'faq'
  | 'blog'
  | 'blog-details'
  | 'careers'
  | 'contact'
  | 'quote'
  | 'not-found';

export interface TimberSpecies {
  id: string;
  name: string;
  swahiliName: string;
  botanicalName: string;
  category: 'Hardwood' | 'Softwood';
  jankaHardness: number; // in N or lbf
  density: number; // kg/m3
  durability: 'Class 1 - Very Durable' | 'Class 2 - Durable' | 'Class 3 - Moderately Durable';
  grain: string;
  color: string;
  workability: 'High' | 'Medium' | 'Challenging (High Density)';
  moistureEquilibrium: string;
  commonUses: string[];
  description: string;
  image: string;
  textureImage: string;
}

export interface ProductItem {
  id: string;
  title: string;
  swahiliTitle?: string;
  category: 'Hardwood Timber' | 'Softwood Timber' | 'Wood Products' | 'Custom Wood Orders';
  species: string;
  grade: 'Grade A Select' | 'Structural Grade 1' | 'Commercial Joinery' | 'Kiln-Dried Architectural';
  dimensions: string;
  moistureContent: string;
  applications: string[];
  description: string;
  priceIndication: string;
  inStock: boolean;
  image: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  swahiliTitle: string;
  pageId: PageId;
  tagline: string;
  description: string;
  machinery: string[];
  tolerances: string;
  turnaround: string;
  processSteps: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  applications: string[];
  image: string;
  secondaryImage: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  swahiliTitle: string;
  category: 'Luxury Villa' | 'Safari Lodge' | 'Commercial' | 'Fine Carpentry' | 'Pergola & Decking';
  location: string;
  year: string;
  materialsUsed: string[];
  challenge: string;
  timberSelection: string;
  process: string;
  craftsmanship: string;
  result: string;
  heroImage: string;
  gallery: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  swahiliTitle?: string;
  category: 'Timber Tips' | 'Construction' | 'Furniture' | 'Wood Care' | 'Forestry' | 'Industry News';
  readTime: string;
  publishDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  swahiliRole: string;
  bio: string;
  expertise: string[];
  experienceYears: number;
  image: string;
}

export interface FaqItem {
  id: string;
  category: 'Timber & Species' | 'Orders & Sizing' | 'Quality & Kiln Drying' | 'Delivery & Logistics' | 'Custom Carpentry';
  question: string;
  questionSwahili: string;
  answer: string;
  answerSwahili: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Forestry' | 'Sawmill' | 'Raw Timber' | 'Fine Furniture' | 'Modern Architecture' | 'Joinery';
  location: string;
  description: string;
  image: string;
  aspect: 'square' | 'portrait' | 'landscape';
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  company: string;
  location: string;
  project: string;
  rating: number;
  quote: string;
  date: string;
  image?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Apprenticeship' | 'Contract';
  description: string;
  requirements: string[];
  benefits: string[];
}
