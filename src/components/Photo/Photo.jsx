import Image from 'next/image';
import { stockPhoto } from '@/data/stock-photos';

/**
 * A baking or celebration photo (src/data/stock-photos.js) that fills its
 * parent. The parent must be positioned and sized (the site's arches and
 * circles are). `position` moves the crop, e.g. '50% 30%'.
 */
export default function Photo({ id, sizes, position = '50% 50%', priority = false, className }) {
  const p = stockPhoto(id);
  return (
    <Image
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      quality={75}
      placeholder="blur"
      blurDataURL={p.blurDataURL}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      style={{ objectFit: 'cover', objectPosition: position }}
    />
  );
}
