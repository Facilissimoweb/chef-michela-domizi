import type { ImgHTMLAttributes } from 'react'

import { IMAGES, type ImageKey } from '../content'
import { cx } from '../lib/cx'

/** Fascia "scheda vuota" per le foto non ancora caricate. */
export function ImagePlaceholder({ label, className, style }: { label: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      role="img"
      aria-label={`Foto non ancora disponibile: ${label}`}
      className={cx('flex items-center justify-center bg-frost p-4 text-center', className)}
      style={style}
    >
      <span className="caps max-w-[24ch] text-muted">[DA FORNIRE: foto — {label}]</span>
    </div>
  )
}

/** Una foto da IMAGES in una cornice a rapporto fisso. Con `src: null` mostra il segnaposto. */
export function Photo({
  image,
  ratio = '4/3',
  zoom = false,
  className,
  imgClassName,
  alt,
  ...rest
}: { image: ImageKey; ratio?: string; zoom?: boolean; imgClassName?: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>) {
  const p = IMAGES[image]
  if (!p.src) {
    return <ImagePlaceholder label={p.label} className={cx('w-full', className)} style={{ aspectRatio: ratio }} />
  }
  return (
    <div className={cx('relative overflow-hidden bg-frost', className)} style={{ aspectRatio: ratio }}>
      <img
        src={p.src}
        alt={alt ?? p.label}
        loading="lazy"
        decoding="async"
        className={cx(
          'absolute inset-0 size-full object-cover',
          zoom && 'transition-transform duration-[1100ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]',
          imgClassName,
        )}
        {...rest}
      />
    </div>
  )
}
