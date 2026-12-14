/** "LKR 4,500" when a price is set, otherwise "Price on request". */
export function formatPrice(price) {
  if (typeof price !== 'number') return 'Price on request';
  return `LKR ${price.toLocaleString('en-LK')}`;
}

export function availabilityLabel(availability) {
  switch (availability) {
    case 'available':
      return 'Available now';
    case 'unavailable':
      return 'Currently unavailable';
    case 'made-to-order':
    default:
      return 'Made to order';
  }
}

/** "August 2024" from "2024-08-03". */
export function formatMonth(iso) {
  if (!iso) return '';
  const [y, m] = iso.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}
