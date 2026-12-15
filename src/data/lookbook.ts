export interface LookbookItem {
  id: string;
  title: string;
  categorySlug: string;
  categoryLabel: string;
  imageKey: string;
  altText: string;
  caption: string;
  fabricNote: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-corporate-blazer',
    title: 'Executive Blazer & Collar Ensemble',
    categorySlug: 'corporate',
    categoryLabel: 'Corporate',
    imageKey: 'hero-suit-collar-tie',
    altText: 'Design concept tailored navy corporate blazer, white shirt and blue-red silk tie',
    caption: 'Structured navy blazer matched with crisp white formal shirting and brand-accent tie.',
    fabricNote: 'Tropical poly-viscose suiting & pinpoint cotton blend',
  },
  {
    id: 'lb-school-set',
    title: 'Kerala School Uniform Set (Churidar, Overcoat & Shirt)',
    categorySlug: 'school',
    categoryLabel: 'School',
    imageKey: 'uniform-school',
    altText: 'Design concept Kerala-style school uniforms with checked churidar kurta, navy overcoat vest, salwar pants and boys checked shirt with trousers on mannequins',
    caption: 'Checked half-sleeve Kerala school churidar with tailored navy overcoat vest alongside matching checked shirt and pleated trousers.',
    fabricNote: '60/40 cotton-poly check shirting & medium GSM poly-viscose',
  },
  {
    id: 'lb-corporate-full',
    title: 'Full-Length Corporate Suiting',
    categorySlug: 'corporate',
    categoryLabel: 'Corporate',
    imageKey: 'uniform-corporate',
    altText: 'Design concept adult Indian executive in full-length navy corporate suit and tie',
    caption: 'Balanced shoulder fit and crease-resistant trouser drape for office and showroom staff.',
    fabricNote: 'Terry-rayon suiting & combed shirting',
  },
  {
    id: 'lb-hypermarket-polo',
    title: 'Hypermarket Floor Staff Polo & Apron',
    categorySlug: 'hypermarket',
    categoryLabel: 'Hypermarket',
    imageKey: 'uniform-hypermarket',
    altText: 'Design concept adult Indian retail associate in royal blue polo with red trim and apron',
    caption: 'High-visibility royal blue polo with crimson collar tipping and reinforced counter apron.',
    fabricNote: '220 GSM honeycomb pique & 240 GSM twill',
  },
  {
    id: 'lb-hospital-scrubs',
    title: 'Clinician Scrubs & Consultation Coat',
    categorySlug: 'hospital',
    categoryLabel: 'Hospital',
    imageKey: 'uniform-hospital',
    altText: 'Design concept adult Indian doctor wearing slate blue scrubs and crisp white lab coat',
    caption: 'Breathable slate-blue medical scrubs layered beneath a crisp notched-lapel lab coat.',
    fabricNote: 'Cotton-rich scrub poplin & mercerised gabardine',
  },
  {
    id: 'lb-hospital-nurse',
    title: 'Nursing Tunic & Trouser Set',
    categorySlug: 'hospital',
    categoryLabel: 'Hospital',
    imageKey: 'uniform-nurse',
    altText: 'Design concept adult Indian nurse wearing tailored teal nursing tunic and matching trousers',
    caption: 'Calm surgical-teal nursing tunic cut for unrestricted shoulder and ward movement.',
    fabricNote: 'Soft breathable cotton-poly poplin',
  },
  {
    id: 'lb-industrial-tech',
    title: 'Factory Work Shirt & Reflective Vest',
    categorySlug: 'industrial',
    categoryLabel: 'Industrial',
    imageKey: 'uniform-industrial',
    altText: 'Design concept adult Indian industrial technician in work shirt, cargo trousers and safety vest',
    caption: 'Reinforced navy twill work shirt and cargo trousers paired with high-visibility yard vest.',
    fabricNote: '240–260 GSM cotton drill & reflective trim',
  },
  {
    id: 'lb-industrial-coverall',
    title: 'One-Piece Workshop Coverall',
    categorySlug: 'industrial',
    categoryLabel: 'Industrial',
    imageKey: 'uniform-coverall',
    altText: 'Design concept adult Indian technician wearing royal blue one-piece cotton twill coverall',
    caption: 'Concealed zip-front royal blue coverall with bar-tacked utility and tool pockets.',
    fabricNote: 'Heavyweight 100% cotton drill',
  },
  {
    id: 'lb-hospitality-chef',
    title: 'Double-Breasted Chef Coat & Apron',
    categorySlug: 'hospitality',
    categoryLabel: 'Hospitality',
    imageKey: 'uniform-hospitality',
    altText: 'Design concept adult Indian chef wearing double-breasted white chef coat and waist apron',
    caption: 'Crisp double-breasted chef jacket with mandarin collar paired with stain-friendly apron.',
    fabricNote: '210 GSM combed cotton chef twill',
  },
  {
    id: 'lb-dress-codes-polo',
    title: 'Coordinated Team & Event Polo Set',
    categorySlug: 'dress-codes',
    categoryLabel: 'Dress Codes',
    imageKey: 'uniform-dress-codes',
    altText: 'Design concept adult Indian team member in deep blue and white trim event polo shirt',
    caption: 'Cut-and-sew tipped collar team polo tailored for corporate events, colleges, and clubs.',
    fabricNote: '220 GSM bio-washed combed cotton pique',
  },
  {
    id: 'lb-fabric-swatches',
    title: 'Tailoring Swatches & Cutting Room Study',
    categorySlug: 'corporate',
    categoryLabel: 'Corporate',
    imageKey: 'fabric-swatches',
    altText: 'Design concept uniform fabric swatches alongside tailor shears and chalk',
    caption: 'Comparing poplin, pique, scrub weave, and heavy suiting shades before bulk cutting.',
    fabricNote: 'Assorted Kerala-ready uniform textiles',
  },
];
