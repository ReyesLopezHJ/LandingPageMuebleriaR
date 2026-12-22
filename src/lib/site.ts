export const site = {
  name: 'Mueblería Reyes',
  tagline: 'Muebles que se sienten como casa',
  descriptor: 'Diseño que habita',
  description:
    'Muebles de diseño ecuatoriano: sofás, comedores, dormitorios y escritorios. Pruébalos en 3D y en realidad aumentada antes de comprarlos.',
  locale: 'es-EC',
  currency: 'USD',
  countryCode: 'EC',
  storeUrl: 'https://tienda.muebleriar.com.ec',
  email: 'hola@muebleriar.com.ec',
  phone: '+593 96 371 6495',
  whatsapp: '593963716495',
  location: {
    city: 'Guayaquil',
    region: 'Guayas',
    country: 'Ecuador',
  },
  hours: [
    { days: 'Lunes a viernes', time: '10:00 – 19:00' },
    { days: 'Sábado', time: '10:00 – 17:00' },
    { days: 'Domingo', time: 'Cerrado' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com/muebleriareyes' },
    { label: 'Facebook', href: 'https://facebook.com/muebleriareyes' },
    { label: 'TikTok', href: 'https://tiktok.com/@muebleriareyes' },
  ],
  app: {
    ios: 'https://apps.apple.com/',
    android: 'https://play.google.com/store',
  },
  partner: {
    name: 'Vivero Campoverde',
    url: 'https://viverocampoverde.netlify.app/',
  },
} as const;

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
export const mailHref = `mailto:${site.email}`;

export function whatsappUrl(message = 'Hola, me interesa un mueble de Mueblería Reyes.'): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes a public asset path with Astro's configured base URL. */
export function assetPath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${normalized}`;
}
