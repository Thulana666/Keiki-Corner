import Image from 'next/image';
import business from '@/data/business';

/**
 * The official Keiki Corner logo, shown exactly as supplied.
 * Only its display height changes; the artwork is never altered.
 */
export default function Logo({ height = 56, priority = false, className }) {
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
      sizes={`${displayWidth}px`}
      style={{ width: displayWidth, height, objectFit: 'contain' }}
    />
  );
}
