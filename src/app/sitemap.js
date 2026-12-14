import products from '@/data/products';
import { absoluteUrl } from '@/lib/seo';

const pages = [
  { path: '/', priority: 1 },
  { path: '/shop', priority: 0.9 },
  { path: '/custom-cakes', priority: 0.8 },
  { path: '/gallery', priority: 0.6 },
  { path: '/our-story', priority: 0.5 },
  { path: '/contact', priority: 0.7 },
];

export default function sitemap() {
  return [
    ...pages.map((p) => ({
      url: absoluteUrl(p.path),
      changeFrequency: 'monthly',
      priority: p.priority,
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/shop/${p.slug}`),
      lastModified: p.postedOn,
      changeFrequency: 'yearly',
      priority: 0.7,
      images: p.images.map((img) => absoluteUrl(img.src)),
    })),
  ];
}
