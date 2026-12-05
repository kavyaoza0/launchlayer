export interface ProjectImage {
  src: string;
  label: string;
  alt: string;
}

export interface ShowcaseProject {
  id: string;
  index: string;
  title: string;
  category: string;
  location?: string;
  year: string;
  scope: string;
  summary: string;
  detail: string;
  images: ProjectImage[];
  liveUrl?: string;
}

export const SHARED_PROJECTS: ShowcaseProject[] = [
  {
    id: 'chronova',
    index: '01',
    title: 'CHRONOVA',
    category: 'Watches',
    location: 'Geneva',
    year: '2026',
    scope: 'Art direction · Web design · Development',
    summary: 'Independent watchmaking website highlighting the titanium Calibre C-01.',
    detail:
      'Built to let brushed titanium surfaces, movement details, and disciplined typography carry the story without visual clutter.',
    images: [
      {
        src: '/assets/aistudio/image_1294e776.png',
        label: 'Home screen',
        alt: 'CHRONOVA independent haute horlogerie website featuring a titanium mechanical watch',
      },
    ],
    liveUrl: 'https://vjhhjv-lx2q.vercel.app/',
  },
  {
    id: 'lumen-roof',
    index: '02',
    title: 'Lumen Roof',
    category: 'Clean Energy',
    year: '2026',
    scope: 'Interactive preview · Web design · Build',
    summary: 'Solar roofing website featuring interactive morning and night home previews.',
    detail:
      'Translates architectural solar engineering into a calm homeowner journey centered around daylight and evening illumination.',
    images: [
      {
        src: '/assets/aistudio/image_815f63d1.png',
        label: 'Home screen',
        alt: 'Lumen Roof solar roofing website with night illumination preview on a modern residence',
      },
    ],
    liveUrl: 'https://lumen-roof-2.ai.studio/',
  },
  {
    id: 'noir-form-studio',
    index: '03',
    title: 'Noir / Form Studio',
    category: 'Creative Studio',
    location: 'Milan & Tokyo',
    year: '2026',
    scope: 'Identity on web · 3D motion · Frontend',
    summary: 'Interactive creative studio website pairing bold type with 3D motion.',
    detail:
      'Sharp typographic pacing and restrained depth give an international multidisciplinary practice an unmistakable digital home.',
    images: [
      {
        src: '/assets/aistudio/image_c3126744.png',
        label: 'Home screen',
        alt: 'Noir / Form Studio interactive creative agency website on a dark canvas',
      },
    ],
    liveUrl: 'https://noir-alpha-six.vercel.app/',
  },
  {
    id: 'vante-skincare',
    index: '04',
    title: 'Vante Cellular Barrier Skincare',
    category: 'Beauty',
    year: '2026',
    scope: 'Editorial storefront · Product story · Build',
    summary: 'Botanical skincare experience built around bio-fermented cellular radiance.',
    detail:
      'Moody lighting, crisp formulation hierarchy, and unhurried whitespace balance clinical credibility with tactile warmth.',
    images: [
      {
        src: '/assets/aistudio/image_2feaa283.png',
        label: 'Home screen',
        alt: 'Vante Cellular Barrier Skincare editorial beauty website showcasing a serum bottle',
      },
    ],
    liveUrl:
      'https://vante-cellular-barrier-skincare-git-main-kavyaoza0s-projects.vercel.app/',
  },
  {
    id: 'house-of-nandini',
    index: '05',
    title: 'House of Nandini',
    category: 'Fashion',
    location: 'India',
    year: '2026',
    scope: 'Online storefront · Collection curation',
    summary: 'Online storefront for hand-loomed artisanal garments and collections.',
    detail:
      'Designed around textile detail and rich color fidelity so embroidery, drape, and heritage craftsmanship stay front and center.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_13.09.28_2da7604e.png',
        label: 'Storefront',
        alt: 'House of Nandini fashion storefront displaying an embroidered maroon artisanal garment',
      },
    ],
    liveUrl: 'https://agrawal-fashion-1094996008929.asia-southeast1.run.app/',
  },
  {
    id: 'atelier-luxe',
    index: '06',
    title: 'Atelier Luxe',
    category: 'Interior Design',
    location: 'Ahmedabad',
    year: '2026',
    scope: 'Spatial portfolio · Editorial layout',
    summary: 'Warm residential and spatial interior architecture website (ATELIER / 08).',
    detail:
      'Pairs plaster-and-travertine photography with calm editorial grids that mirror the studio’s own interior spaces.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.27.45_2_a70b814c.jpg',
        label: 'Home screen',
        alt: 'Atelier Luxe interior design website featuring a warm plaster and travertine living room',
      },
    ],
    liveUrl: 'https://atelier-luxe-vert.vercel.app/',
  },
  {
    id: 'designing-timeless-spaces',
    index: '07',
    title: 'Designing Timeless Spaces',
    category: 'Architecture',
    location: 'Copenhagen',
    year: '2026',
    scope: 'Architecture showcase · Web design · Build',
    summary: 'AURA residential architecture showcase built around stone, timber, and light.',
    detail:
      'Expansive framing and quiet navigation guide visitors through twilight architecture, material studies, and studio ethos.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.28.51_2_ddd8cf57.jpg',
        label: 'Home screen',
        alt: 'AURA Designing Timeless Spaces architectural website featuring a twilight lakeside residence',
      },
    ],
    liveUrl: 'https://desigining-timeless-space.vercel.app/',
  },
  {
    id: 'kaelen-voss',
    index: '08',
    title: 'Kaelen Voss',
    category: 'Portfolio',
    year: '2026',
    scope: 'Personal site · Interactive typography',
    summary: 'Personal website and work showcase for a creative technologist.',
    detail:
      'Balances expressive index typography with fast scanning so collaborators can evaluate craft and reach out immediately.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.31.19_2_b5f7c81d.jpg',
        label: 'Home screen',
        alt: 'Kaelen Voss creative technologist personal portfolio homepage',
      },
    ],
    liveUrl: 'https://kaelen-voss-creative-technologist-portfolio.ai.studio',
  },
  {
    id: 'forma-atelier',
    index: '09',
    title: 'FORMA ATELIER',
    category: 'Architecture',
    location: 'Ahmedabad · Mumbai · Pune',
    year: '2026',
    scope: 'Multi-screen web system · Studio narrative',
    summary: 'Architecture and construction studio website with story and material views.',
    detail:
      'Dual opening and studio-story views present natural stone palettes, timber residences, and multi-city project experience.',
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.29.39_2_ea481f89.jpg',
        label: 'About studio',
        alt: 'FORMA ATELIER about section showing a modern timber house and natural stone swatches',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-01_09.29.16_2_91e614b3.jpg',
        label: 'Opening hero',
        alt: 'FORMA ATELIER dark editorial homepage hero screen',
      },
    ],
  },
];

export const FEATURED_PREVIEW_IDS = ['chronova', 'lumen-roof', 'atelier-luxe'] as const;
