import Image from 'next/image';
import business from '@/data/business';

/**
 * The official Keiki Corner logo, shown exactly as supplied (see
 * scripts/brand-assets.mjs). Only its display size changes, always in
 * proportion. The file has a transparent background meant for light
 * surfaces; on dark ones, place it on a cream tile.
 *
 * `height` fixes the size in pixels. With `fluid`, CSS sets the height
 * (width follows automatically) so it can change at breakpoints.
 */
export default function Logo({ height = 56, fluid = false, priority = false, className, sizes }) {
  const { src, width, height: h, alt } = business.logo;
  const displayWidth = Math.round((width / h) * height);
  return (
    <Image
      src={src}
      width={displayWidth}
      height={height}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : undefined}
      fetchPriority={priority ? 'high' : undefined}
      sizes={sizes || `${displayWidth}px`}
      style={fluid ? { width: 'auto', objectFit: 'contain' } : { width: displayWidth, height, objectFit: 'contain' }}
    />
  );
}
