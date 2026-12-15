export interface ProcessStep {
  step: number;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Enquiry',
    shortDesc: 'Share your uniform category, rough headcount, and preferred garments via quote form, WhatsApp, or phone.',
    detailedDesc:
      'Every project starts with a direct conversation about your organisation, departments, role distinctions, and target schedule. Send existing garment photos, sketches, or simply tell us your sector—school, corporate, hypermarket, hospital, industrial, hospitality, or dress codes.',
    deliverable: 'Initial consultation & category recommendation',
  },
  {
    step: 2,
    title: 'Measurement',
    shortDesc: 'Collect accurate staff or student sizes via sizing charts, sample try-on sets, or arranged measurement sessions.',
    detailedDesc:
      'Proper fit keeps teams comfortable through long shifts in Kerala. Depending on order style, we assist with structured measurement sheets, full-size try-on sets for staff to test in person, or scheduled measurement coordination for tailored items.',
    deliverable: 'Verified size matrix by department or class',
  },
  {
    step: 3,
    title: 'Design & Fabric Selection',
    shortDesc: 'Review physical swatches suited to Kerala’s climate, lock dye shades, and finalise pockets and branding.',
    detailedDesc:
      'Compare breathable cotton-rich poplins, honeycomb piques, poly-viscose suitings, and heavy drill twills under real daylight. We lock exact fabric codes, contrast piping, button styles, embroidery digitisation, and pocket placements.',
    deliverable: 'Signed-off fabric swatch & branding layout',
  },
  {
    step: 4,
    title: 'Sample Approval',
    shortDesc: 'Inspect a stitched pre-production sample garment for collar shape, seam neatness, and logo alignment.',
    detailedDesc:
      'Before bulk fabric cutting begins, we stitch a physical approval piece matching your locked fabric and branding specs. Your management or committee can check drape, wash settle, and functional pocket dimensions firsthand.',
    deliverable: 'Approved physical master sample',
  },
  {
    step: 5,
    title: 'Production & Quality Check',
    shortDesc: 'Controlled cutting, precision stitching, button-hole finishing, and piece-by-piece inspection.',
    detailedDesc:
      'Pattern blocks are graded cleanly across sizes, stress points are reinforced with bar-tack stitching, and every finished garment goes through thread trimming, pressing, measurement verification, and visual inspection before packing.',
    deliverable: 'Quality-checked batch folded & size-labelled',
  },
  {
    step: 6,
    title: 'Delivery',
    shortDesc: 'Neatly bundled, department- or class-sorted handover ready for straightforward staff distribution.',
    detailedDesc:
      'Garments arrive organised by size, department, or class rather than mixed in bulk bundles—making issue day smooth for school stores, HR offices, and hotel managers across Manjeri, Malappuram, Kozhikode, and wider Kerala.',
    deliverable: 'Organised batch dispatch & archived specs for reorders',
  },
];

export const WHY_FORMA = [
  {
    title: 'Precise Stitching',
    description:
      'Even stitch density, crisp collar fusing, clean topstitching, and reinforced pocket stress points across every batch.',
  },
  {
    title: 'Comfortable Fit',
    description:
      'Thoughtful armhole ease, breathable cuts, and separate men’s, women’s, and student sizing built for active daily wear.',
  },
  {
    title: 'Durable Fabrics',
    description:
      'Carefully sourced cotton-rich shirtings, poly-viscose suitings, piques, and twills selected for Kerala’s climate and wash routines.',
  },
  {
    title: 'Consistent Finishing',
    description:
      'Tracked dye lots, neat internal seams, and thorough final pressing so every garment in your team matches seamlessly.',
  },
  {
    title: 'Custom Branding',
    description:
      'Accurate logo embroidery, screen printing, contrast piping, custom ties, and role-based colour coding aligned to your identity.',
  },
  {
    title: 'Timely Delivery',
    description:
      'Structured production stages from sample sign-off to sorted, distribution-ready packing you can plan around reliably.',
  },
];
