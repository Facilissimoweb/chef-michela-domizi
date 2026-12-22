import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

import { IMAGES, type ImageKey } from '../content'
import { cx } from '../lib/cx'
import { ImagePlaceholder } from './Photo'

/**
 * La fotografia due volte: dietro la scena riempie la finestra, sfocata;
 * davanti la stessa scena in una cornice di vetro chiaro che contiene la
 * navigazione, il titolo e la barra di richiesta.
 * Se la foto non c'è ancora (`src: null`), la cornice resta vuota con il
 * segnaposto visibile [DA FORNIRE: foto — ...].
 *
 * `expand` fissa la hero e apre la cornice a tutto schermo mentre scorri.
 */
export function Frame({
  image,
  children,
  expand = false,
  height = 'full',
  position = '50% 50%',
  zoom = 1.08,
  origin = '50% 100%',
  dim = 0,
  className,
}: {
  image: ImageKey
  children: ReactNode
  expand?: boolean
  height?: 'full' | 'page' | 'short'
  position?: string
  /** Scala della foto in cornice; lo sfondo resta largo. */
  zoom?: number
  origin?: string
  /** Ombra extra sulle foto chiare, per il contrasto del testo bianco (0–1). */
  dim?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const pin = expand && !reduce
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useTransform(scrollYProgress, [0, 0.7], [0, 1], { clamp: true })
  const inset = useTransform(p, (v) => `calc(var(--frame-y) * ${1 - v}) calc(var(--frame-x) * ${1 - v})`)
  const ring = useTransform(p, [0, 1], [9, 0])
  const scale = useTransform(p, [0, 1], [zoom, 1])
  const img = IMAGES[image]

  const heights = {
    full: 'h-svh min-h-[680px] md:min-h-[760px]',
    page: 'h-[78svh] min-h-[560px] md:min-h-[620px]',
    short: 'h-[56svh] min-h-[460px]',
  }

  return (
    <div ref={ref} className={cx('relative', pin && 'h-[165svh]', className)}>
      <section
        className={cx(
          'relative overflow-hidden bg-dusk [--frame-x:10px] [--frame-y:10px] md:[--frame-x:63px] md:[--frame-y:96px]',
          height !== 'full' && 'md:[--frame-y:64px]',
          heights[height],
          pin && 'sticky top-0',
        )}
      >
        {/* La finestra dietro la cornice: la stessa scena, più morbida e scura. */}
        {img.src ? (
          <img src={img.src} alt="" aria-hidden className="absolute inset-0 size-full scale-[1.04] object-cover blur-[1.5px] brightness-[0.86] saturate-[0.7]" />
        ) : (
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#4a4747_0%,#3e3d3d_55%,#211e1e_100%)]" aria-hidden />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(62_58_58/0.34)_0%,rgb(62_58_58/0.16)_45%,rgb(10_8_8/0.5)_100%)]" aria-hidden />

        <motion.div className="absolute" style={{ inset: pin ? inset : 'var(--frame-y) var(--frame-x)' }}>
          <motion.div
            className="absolute inset-0 border border-white/45 bg-[rgb(246_246_246/0.16)] shadow-[var(--shadow-frame)] backdrop-blur-[10px]"
            style={{ padding: pin ? ring : 9 }}
          >
            <div className="relative size-full overflow-hidden bg-dusk">
              {img.src ? (
                <motion.img
                  src={img.src}
                  alt={img.label}
                  fetchPriority="high"
                  className="absolute inset-0 size-full object-cover saturate-[0.8]"
                  style={{ objectPosition: position, scale: pin ? scale : zoom, transformOrigin: origin }}
                />
              ) : (
                <ImagePlaceholder label={img.label} className="absolute inset-0 size-full !bg-dusk/60 ![&_span]:text-white/80" />
              )}
              <div className="absolute inset-0 bg-[rgb(246_246_246/0.05)]" aria-hidden />
              {/* Un velo morbido dietro il titolo, perché il bianco regga anche su cieli chiari. */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_44%_at_50%_35%,rgb(10_8_8/0.42)_0%,rgb(10_8_8/0.3)_38%,rgb(10_8_8/0.1)_72%,transparent_100%)]" aria-hidden />
              {dim > 0 && <div className="absolute inset-0 bg-scrim" style={{ opacity: dim }} aria-hidden />}
              {/* Luce in alto per la nav, crepuscolo in basso per la barra. */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(62_58_58/0.22)_0%,transparent_22%,transparent_62%,rgb(10_8_8/0.34)_82%,rgb(10_8_8/0.78)_100%)]" aria-hidden />
              <div className="relative flex size-full flex-col">{children}</div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}

/** Il grande titolo corsivo della hero, che sale riga per riga. */
export function FrameTitle({ lines, className, as: Tag = 'h1' }: { lines: string[]; className?: string; as?: 'h1' | 'h2' }) {
  return (
    <Tag className={cx('font-display-italic text-center text-hero text-white [text-shadow:0_2px_30px_rgb(10_8_8/0.28)]', className)}>
      {lines.map((line, i) => (
        <span key={line} className="block animate-rise" style={{ animationDelay: `${180 + i * 140}ms` }}>
          {line}
        </span>
      ))}
    </Tag>
  )
}
