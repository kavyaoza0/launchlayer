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
    label: 'WEB EXPERIENCE',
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
  theme: RibbonTheme;
  world: RibbonWorld;
  ratio: number;
  image?: string;
  imageAlt?: string;
}

export const RIBBON_PROJECTS: RibbonProject[] = [
  {
    id: 'chronova',
    number: '01',
    title: 'CHRONOVA',
    category: 'Watches',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/image_1294e776.png',
    imageAlt: 'CHRONOVA independent haute horlogerie website featuring titanium watch',
  },
  {
    id: 'atelier-luxe',
    number: '02',
    title: 'Atelier Luxe',
    category: 'Interior Design',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.27.45_2_a70b814c.jpg',
    imageAlt: 'Atelier Luxe interior architecture website showcasing warm travertine living space',
  },
  {
    id: 'lumen-roof',
    number: '03',
    title: 'Lumen Roof',
    category: 'Clean Energy',
    theme: 'screenshot',
    world: 'build',
    ratio: 16 / 9,
    image: '/assets/aistudio/image_815f63d1.png',
    imageAlt: 'Lumen Roof solar roofing website with night illumination preview',
  },
  {
    id: 'house-of-nandini',
    number: '04',
    title: 'House of Nandini',
    category: 'Fashion',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_13.09.28_2da7604e.png',
    imageAlt: 'House of Nandini artisanal fashion storefront showcasing embroidered apparel',
  },
  {
    id: 'noir-form-studio',
    number: '05',
    title: 'Noir / Form Studio',
    category: 'Creative Studio',
    theme: 'screenshot',
    world: 'build',
    ratio: 16 / 9,
    image: '/assets/aistudio/image_c3126744.png',
    imageAlt: 'Noir / Form Studio interactive creative agency website',
  },
  {
    id: 'designing-timeless-spaces',
    number: '06',
    title: 'Designing Timeless Spaces',
    category: 'Architecture',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.28.51_2_ddd8cf57.jpg',
    imageAlt: 'AURA Designing Timeless Spaces architectural website over twilight lakeside pavilion',
  },
  {
    id: 'vante-skincare',
    number: '07',
    title: 'Vante Skincare',
    category: 'Beauty',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/image_2feaa283.png',
    imageAlt: 'Vante Cellular Barrier Skincare editorial beauty website',
  },
  {
    id: 'forma-atelier-studio',
    number: '08',
    title: 'FORMA ATELIER',
    category: 'Architecture',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.29.39_2_ea481f89.jpg',
    imageAlt: 'FORMA ATELIER studio showcase highlighting natural timber and stone architecture',
  },
  {
    id: 'kaelen-voss',
    number: '09',
    title: 'Kaelen Voss',
    category: 'Portfolio',
    theme: 'screenshot',
    world: 'learn',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.31.19_2_b5f7c81d.jpg',
    imageAlt: 'Kaelen Voss creative technologist personal portfolio hero',
  },
  {
    id: 'forma-atelier',
    number: '10',
    title: 'FORMA ATELIER',
    category: 'Architecture',
    theme: 'screenshot',
    world: 'brand',
    ratio: 16 / 9,
    image: '/assets/aistudio/Screenshot_2026-12-01_09.29.16_2_91e614b3.jpg',
    imageAlt: 'FORMA ATELIER architecture and construction studio hero screen',
  },
];
