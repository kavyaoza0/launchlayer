export type RibbonTheme =
  | 'kanso'
  | 'vespera'
  | 'meridian'
  | 'soraia'
  | 'solis'
  | 'vance'
  | 'sorel'
  | 'kronos'
  | 'forma'
  | 'stratum'
  | 'monograph'
  | 'tala'
  | 'norden'
  | 'verre'
  | 'orbit'
  | 'kinetix'
  | 'screenshot';

export type RibbonWorld = 'brand' | 'build' | 'learn';

export interface WorldMeta {
  label: string;
  color: string;
  onColor: string;
}

export const WORLD_META: Record<RibbonWorld, WorldMeta> = {
  build: {
    label: 'WEB APP',
    color: '#3AA8D0',
    onColor: '#04121A',
  },
  brand: {
    label: 'WEBSITE',
    color: '#EEF4F6',
    onColor: '#0A0E11',
  },
  learn: {
    label: 'PORTFOLIO',
    color: '#9ED8E4',
    onColor: '#0E2A3B',
  },
};

export interface RibbonProject {
  id: string;
  number: string;
  title: string;
  category: string;
  url: string;
  theme: RibbonTheme;
  world: RibbonWorld;
  ratio: number;
  image?: string;
  imageAlt?: string;
}

export const RIBBON_PROJECTS: RibbonProject[] = [
  {
    id: 'kanso-atelier',
    number: '01',
    title: 'Kanso Atelier',
    category: 'Architecture',
    url: 'https://tesselo.in/projects/kanso-atelier',
    theme: 'kanso',
    world: 'brand',
    ratio: 16 / 9,
    image: '/src/assets/images/project_kanso_architecture_1795538724169.jpg',
    imageAlt: 'Concrete and warm cedar architectural pavilion beside a still reflecting pool',
  },
  {
    id: 'vespera-botanica',
    number: '02',
    title: 'Vespera Botanica',
    category: 'Online Store',
    url: 'https://tesselo.in/projects/vespera-botanica',
    theme: 'vespera',
    world: 'brand',
    ratio: 16 / 9,
    image: '/src/assets/images/project_vespera_botanical_1795538724689.jpg',
    imageAlt: 'Dark amber glass dropper bottle on basalt stone with botanical stem',
  },
  {
    id: 'meridian-ledger',
    number: '03',
    title: 'Meridian Ledger',
    category: 'Finance App',
    url: 'https://tesselo.in/projects/meridian-ledger',
    theme: 'meridian',
    world: 'build',
    ratio: 16 / 10,
  },
  {
    id: 'soraia-acoustics',
    number: '04',
    title: 'Soraia Acoustics',
    category: 'Audio Store',
    url: 'https://tesselo.in/projects/soraia-acoustics',
    theme: 'soraia',
    world: 'brand',
    ratio: 16 / 9,
    image: '/src/assets/images/project_soraia_audio_1795538726091.jpg',
    imageAlt: 'Brushed anodized aluminum studio monitor speaker and rotary dial',
  },
  {
    id: 'atelier-08',
    number: '05',
    title: 'ATELIER / 08',
    category: 'Interior Architecture',
    url: 'https://tesselo.in/projects/atelier-08',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.27.45_2_a70b814c.jpg',
    imageAlt: 'ATELIER / 08 interior architecture website showcasing warm travertine and plaster living spaces',
  },
  {
    id: 'forma-atelier',
    number: '06',
    title: 'FORMA ATELIER',
    category: 'Architecture',
    url: 'https://tesselo.in/projects/forma-atelier',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.29.16_2_91e614b3.jpg',
    imageAlt: 'FORMA ATELIER architecture and construction studio hero screen',
  },
  {
    id: 'house-of-nandini',
    number: '07',
    title: 'House of Nandini',
    category: 'Fashion & Apparel',
    url: 'https://tesselo.in/projects/house-of-nandini',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_13.09.28_2da7604e.png',
    imageAlt: 'House of Nandini artisanal fashion storefront showcasing embroidered apparel',
  },
  {
    id: 'kronos-horology',
    number: '08',
    title: 'Kronos Horology',
    category: 'Watch Store',
    url: 'https://tesselo.in/projects/kronos-horology',
    theme: 'kronos',
    world: 'brand',
    ratio: 1500 / 1000,
    image: '/src/assets/images/ribbon_watch_ecommerce_1795552711751.jpg',
    imageAlt: 'Mechanical chronograph timepiece resting on dark slate with brass tools',
  },
  {
    id: 'forma-atelier-studio',
    number: '09',
    title: 'FORMA ATELIER',
    category: 'Studio Showcase',
    url: 'https://tesselo.in/projects/forma-atelier-studio',
    theme: 'screenshot',
    world: 'learn',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.29.39_2_ea481f89.jpg',
    imageAlt: 'FORMA ATELIER studio showcase section highlighting natural timber and stone architecture',
  },
  {
    id: 'stratum-cloud',
    number: '10',
    title: 'Stratum Cloud',
    category: 'Cloud Software',
    url: 'https://tesselo.in/projects/stratum-cloud',
    theme: 'stratum',
    world: 'build',
    ratio: 16 / 9,
  },
  {
    id: 'aura-copenhagen',
    number: '11',
    title: 'AURA',
    category: 'Architecture',
    url: 'https://tesselo.in/projects/aura',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.28.51_2_ddd8cf57.jpg',
    imageAlt: 'AURA Studio Copenhagen architectural website hero over twilight lakeside pavilion',
  },
  {
    id: 'tala-dining',
    number: '12',
    title: 'Tala & Co.',
    category: 'Hospitality',
    url: 'https://tesselo.in/projects/tala-co',
    theme: 'tala',
    world: 'brand',
    ratio: 16 / 10,
    image: '/src/assets/images/project_tala_dining_1795538725380.jpg',
    imageAlt: 'Artisan stoneware plates with sourdough and olive oil on charred oak',
  },
  {
    id: 'norden-mobility',
    number: '13',
    title: 'Norden Mobility',
    category: 'Product Showcase',
    url: 'https://tesselo.in/projects/norden-mobility',
    theme: 'norden',
    world: 'build',
    ratio: 16 / 9,
    image: '/src/assets/images/project_norden_mobility_1795538725170.jpg',
    imageAlt: 'Matte carbon urban electric bicycle in a minimalist concrete space',
  },
  {
    id: 'maison-verre',
    number: '14',
    title: 'Maison Verre',
    category: 'Fashion Editorial',
    url: 'https://tesselo.in/projects/maison-verre',
    theme: 'verre',
    world: 'brand',
    ratio: 16 / 10,
    image: '/src/assets/images/direction_editorial_fashion_1795542741389.jpg',
    imageAlt: 'High-contrast editorial fashion silhouette in warm diffused studio light',
  },
  {
    id: 'orbit-settlement',
    number: '15',
    title: 'Orbit Settlement',
    category: 'Payments App',
    url: 'https://tesselo.in/projects/orbit-settlement',
    theme: 'orbit',
    world: 'build',
    ratio: 16 / 9,
  },
  {
    id: 'kaelen-voss',
    number: '16',
    title: 'Kaelen Voss',
    category: 'Creative Technologist',
    url: 'https://tesselo.in/projects/kaelen-voss',
    theme: 'screenshot',
    world: 'learn',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.31.19_2_b5f7c81d.jpg',
    imageAlt: 'Kaelen Voss creative technologist portfolio with WebGPU telemetry hero',
  },
];
