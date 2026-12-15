export const SITE = {
  brand: 'Forma Unifying',
  tagline: 'Stitching Excellence, Crafted with Precision.',
  address: {
    street: 'City Point Shopping Mall, Calicut Road',
    locality: 'Manjeri',
    district: 'Malappuram',
    state: 'Kerala',
    country: 'India',
    postalCode: '676121',
    full: 'City Point Shopping Mall, Calicut Road, Manjeri, Malappuram, Kerala, India 676121',
    mapQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=City+Point+Shopping+Mall+Calicut+Road+Manjeri+Malappuram+Kerala+676121',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=City%20Point%20Shopping%20Mall%2C%20Calicut%20Road%2C%20Manjeri%2C%20Malappuram%2C%20Kerala%20676121&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  phone: '+91 75590 55077',
  phoneHref: 'tel:+917559055077',
  whatsapp: {
    number: '917559055077',
    display: '+91 75590 55077',
  },
  email: 'formaunifyingindia@gmail.com',
  emailHref: 'mailto:formaunifyingindia@gmail.com',
  domain: {
    url: 'https://formaunifying.in',
  },
  hours: {
    display: '9:00 AM – 9:00 PM',
    schemaHours: '09:00-21:00',
  },
  social: {
    instagram: {
      url: 'https://www.instagram.com/formaunifyingindia/',
      label: 'Instagram',
    },
  },
  aboutText: [
    'We are a dedicated manufacturing company committed to delivering quality craftsmanship, precision, and excellence in every stitch. With a skilled team and a passion for perfection, we specialise in transforming fabrics into beautifully finished garments that meet the highest standards of quality and comfort.',
    'From careful fabric handling to detailed finishing, every stage of our production process reflects our commitment to precision, consistency, and customer satisfaction. We believe that great garments begin with great craftsmanship, and we strive to build lasting trust through quality, reliability, and timely delivery.',
  ],
  areaServed: ['Manjeri', 'Malappuram', 'Kozhikode', 'Calicut', 'Kerala'],
  analytics: {
    ga4Id: import.meta.env.PUBLIC_GA4_ID || '',
    gscVerification: import.meta.env.PUBLIC_GSC_VERIFICATION || '',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsapp.number}?text=${encoded}`;
}
