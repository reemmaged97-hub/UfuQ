import { getImage } from '@/lib/images';

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  imgProps?: React.ImgHTMLAttributes<HTMLImageElement> & Record<`data-${string}`, string | boolean>;
};

/** <picture> with pre-generated AVIF + WebP width variants (see scripts/build-images.mjs). */
export default function Picture({ src, alt, sizes, className, imgClassName, priority, style, imgProps }: Props) {
  const img = getImage(src);
  return (
    <picture className={className} style={style}>
      {img.avif && <source type="image/avif" srcSet={img.avif} sizes={sizes} />}
      <source type="image/webp" srcSet={img.webp} sizes={sizes} />
      <img
        src={img.src}
        alt={alt}
        width={img.width}
        height={img.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
        {...imgProps}
      />
    </picture>
  );
}
