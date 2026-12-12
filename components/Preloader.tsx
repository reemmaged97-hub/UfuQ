import { imageUrl } from '@/lib/images';

/** First-visit preloader. Shown only when the boot script adds html.show-pre; animated by <Motion />. */
export default function Preloader({ label }: { label: string }) {
  return (
    <div className="preloader bp-grid" data-preloader aria-hidden="true" title={label}>
      <div className="logo-shine pre-mark" data-pre-mark style={{ ['--logo-mask' as string]: `url(${imageUrl('logo/mark', 256)})` }}>
        <img src={imageUrl('logo/mark', 256)} alt="" width={150} height={97} />
        <span className="shine" data-pre-shine aria-hidden="true" />
      </div>
    </div>
  );
}
