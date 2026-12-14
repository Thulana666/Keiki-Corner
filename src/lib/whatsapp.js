import business from '@/data/business';

/** Build a wa.me link that opens WhatsApp with `text` already typed. */
export function whatsappLink(text) {
  const base = `https://wa.me/${business.contact.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Format an ISO date (yyyy-mm-dd) as "Saturday, 20 December 2026". */
export function formatOrderDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** "Pickup from Waragoda, Kelaniya" or "Delivery requested to <area>". */
export function collectionLine(collection, deliveryArea) {
  if (collection === 'delivery') {
    return `Delivery requested${deliveryArea?.trim() ? ` to ${deliveryArea.trim()}` : ' (nearby)'}`;
  }
  if (collection === 'pickup') return `Pickup from Waragoda, ${business.location.area}`;
  return null;
}

/**
 * The full order message, in the format the business receives on WhatsApp.
 * Empty optional fields are left out so the message stays short.
 */
export function buildOrderMessage({
  product,
  size,
  flavour,
  quantity,
  date,
  cakeMessage,
  instructions,
  collection,
  deliveryArea,
  name,
  pageUrl,
}) {
  const lines = ['Hello Keiki Corner!', 'I would like to place an order.', ''];
  lines.push(`Product: ${product}`);
  if (flavour) lines.push(`Flavour: ${flavour}`);
  lines.push(`Size: ${size?.trim() || 'Please advise'}`);
  lines.push(`Quantity: ${quantity}`);
  lines.push(`Required Date: ${formatOrderDate(date)}`);
  const how = collectionLine(collection, deliveryArea);
  if (how) lines.push(`Pickup / Delivery: ${how}`);
  if (cakeMessage?.trim()) lines.push(`Message on cake: ${cakeMessage.trim()}`);
  lines.push(`Special Instructions: ${instructions?.trim() || 'None'}`);
  if (name?.trim()) lines.push(`Name: ${name.trim()}`);
  if (pageUrl) lines.push(`Reference: ${pageUrl}`);
  lines.push('', 'Please let me know the availability and ordering details.', 'Thank you!');
  return lines.join('\n');
}

/** The custom-cake request from the Custom Cakes page, in the same layout. */
export function buildCustomMessage({
  item,
  occasion,
  size,
  flavour,
  date,
  theme,
  cakeMessage,
  instructions,
  collection,
  deliveryArea,
  hasPhotos,
  name,
}) {
  const lines = ['Hello Keiki Corner!', 'I would like to order a custom cake.', ''];
  lines.push(`Product: ${item || 'Custom cake'}`);
  if (occasion?.trim()) lines.push(`Occasion: ${occasion.trim()}`);
  if (flavour?.trim()) lines.push(`Flavour: ${flavour.trim()}`);
  lines.push(`Size: ${size?.trim() || 'Please advise'}`);
  lines.push(`Required Date: ${formatOrderDate(date)}`);
  const how = collectionLine(collection, deliveryArea);
  if (how) lines.push(`Pickup / Delivery: ${how}`);
  if (theme?.trim()) lines.push(`Theme and colours: ${theme.trim()}`);
  if (cakeMessage?.trim()) lines.push(`Message on cake: ${cakeMessage.trim()}`);
  lines.push(`Special Instructions: ${instructions?.trim() || 'None'}`);
  if (name?.trim()) lines.push(`Name: ${name.trim()}`);
  if (hasPhotos) lines.push('', 'I will send reference photos in this chat.');
  lines.push('', 'Please let me know the availability and ordering details.', 'Thank you!');
  return lines.join('\n');
}

/** A free-form question from the Contact page. */
export function buildEnquiryMessage({ message, name }) {
  const lines = ['Hello Keiki Corner!', '', message.trim()];
  if (name?.trim()) lines.push('', `Name: ${name.trim()}`);
  lines.push('', 'Thank you!');
  return lines.join('\n');
}

/** A short enquiry used by the quick "Order" buttons on product cards. */
export function quickEnquiry(productName) {
  return [
    'Hello Keiki Corner!',
    `I'm interested in the ${productName}.`,
    'Could you let me know the availability and ordering details?',
    'Thank you!',
  ].join('\n');
}

export const generalEnquiry = [
  'Hello Keiki Corner!',
  "I'd like to order a cake. Could you help me with the options?",
  'Thank you!',
].join('\n');
