import business from '@/data/business';
import { getCategory } from '@/data/categories';

export const absoluteUrl = (path = '/') => new URL(path, business.siteUrl).toString();

const DEFAULT_IMAGE = {
  url: '/images/og-keiki-corner.jpg',
  width: 1200,
  height: 630,
  alt: 'A Keiki Corner anniversary cake beside the Keiki Corner logo',
};

/** Page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path = '/', image }) {
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_LK',
      siteName: business.name,
      title: title ? `${title} | ${business.name}` : business.name,
      description,
      url: path,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: title ? `${title} | ${business.name}` : business.name,
      description,
      images: images.map((i) => i.url),
    },
  };
}

/** Schema.org Bakery (a LocalBusiness type), using only verified details. */
export function bakeryJsonLd() {
  const { contact, social, location } = business;
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': absoluteUrl('/#bakery'),
    name: business.name,
    slogan: business.tagline,
    description:
      'Home bakery in Waragoda, Kelaniya, Sri Lanka, making customised birthday, anniversary and wedding cakes, wedding cake structures, bento cakes, cupcakes and brownies to order.',
    url: absoluteUrl('/'),
    logo: absoluteUrl(business.logo.src),
    image: absoluteUrl(DEFAULT_IMAGE.url),
    foundingDate: String(business.established),
    telephone: contact.phones[0].tel,
    email: contact.email || undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: location.area,
      addressCountry: location.countryCode,
      ...(location.streetAddress ? { streetAddress: location.streetAddress } : {}),
      ...(location.postalCode ? { postalCode: location.postalCode } : {}),
    },
    ...(location.mapUrl ? { hasMap: location.mapUrl } : {}),
    // Opening hours are only published once the days are known (see business.js).
    ...(business.hours?.days && business.hours.dayOfWeek
      ? {
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: business.hours.dayOfWeek,
            opens: business.hours.opens,
            closes: business.hours.closes,
          },
        }
      : {}),
    areaServed: business.areasServed.map((name) => ({ '@type': 'City', name })),
    sameAs: [social.instagram, social.facebook],
    contactPoint: contact.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.tel,
      contactType: 'customer service',
      areaServed: 'LK',
    })),
  };
}

/** Schema.org Product. Offers are only included when a price is verified. */
export function productJsonLd(product) {
  const category = getCategory(product.category);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((i) => absoluteUrl(i.src)),
    sku: product.id,
    category: category?.name,
    brand: { '@type': 'Brand', name: business.name },
    url: absoluteUrl(`/shop/${product.slug}`),
    ...(product.price
      ? {
          offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: 'LKR',
            availability: 'https://schema.org/PreOrder',
            seller: { '@id': absoluteUrl('/#bakery') },
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
