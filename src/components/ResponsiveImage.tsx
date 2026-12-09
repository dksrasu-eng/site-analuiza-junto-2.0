import type { ImgHTMLAttributes } from 'react';
import manifest from '../data/imageManifest.json';

type ImageEntry = { width: number; height: number; sources: { width: number; src: string }[] };
const images: Record<string, ImageEntry> = manifest;

/** Native image sizing and lazy loading, without an extra layout wrapper. */
export function ResponsiveImage({
  src, sizes = '(max-width: 767px) 100vw, 60vw', loading = 'lazy',
  decoding = 'async', width, height, srcSet, ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const image = src ? images[src] : undefined;
  const fallback = image?.sources.find(s => s.width >= 960) ?? image?.sources.at(-1);
  return (
    <img
      {...props}
      src={fallback?.src ?? src}
      srcSet={srcSet ?? image?.sources.map(s => `${s.src} ${s.width}w`).join(', ')}
      sizes={image || srcSet ? sizes : undefined}
      width={width ?? image?.width}
      height={height ?? image?.height}
      loading={loading}
      decoding={decoding}
    />
  );
}
