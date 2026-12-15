// Ready-made proof data slots.
// Keep `enabled: false` and arrays empty until verified client data is supplied by Forma Unifying.
// Never populate with invented clients, testimonials, or statistics.

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organisation: string;
}

export interface ClientLogoItem {
  name: string;
  logoSrc: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export const PROOF_DATA = {
  testimonials: {
    enabled: false,
    items: [] as TestimonialItem[],
  },
  clientLogos: {
    enabled: false,
    items: [] as ClientLogoItem[],
  },
  statistics: {
    enabled: false,
    items: [] as StatItem[],
  },
};
