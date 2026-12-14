import business from '@/data/business';

export default function manifest() {
  return {
    name: `${business.name} | ${business.tagline}`,
    short_name: business.name,
    description: 'Made-to-order cakes from a home bakery in Waragoda, Kelaniya, Sri Lanka, since 1996.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF9F2',
    theme_color: '#71391F',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
