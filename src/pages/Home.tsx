import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { ArrowLink, IconButton } from '../components/Button'
import { ExperienceCard } from '../components/ExperienceCard'
import { Frame, FrameTitle } from '../components/Frame'
import { Nav, StickyNav } from '../components/Nav'
import { PackageCard } from '../components/PackageCard'
import { Photo } from '../components/Photo'
import { Quote } from '../components/Quote'
import { RequestBar } from '../components/RequestBar'
import { Reveal } from '../components/Reveal'
import { Container, Section, SectionHeading } from '../components/Section'
import { ServiceCard } from '../components/ServiceCard'
import { Stat } from '../components/Stat'
import { AREAS, EVENT_FORMATS, EXPERIENCES, HERO, HOME, PACKAGES, PHILOSOPHY, REVIEWS_TITLE, SERVICES, TESTIMONIALS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle(
    undefined,
    'Chef Michela Domizi: cucina rurale contemporanea delle Marche. Chef privato a domicilio, consulenza per ristoranti, eventi e catering tra Macerata e Civitanova Marche.',
  )
  return (
    <>
      <StickyNav />
      <Frame image="hero" expand position="50% 22%" zoom={1.2} origin="50% 40%">
        <Nav />
        <div className="flex flex-1 flex-col items-center px-4 pt-[58px] md:pt-[74px]">
          <p className="caps mb-5 text-white/85">{HERO.eyebrow}</p>
          <FrameTitle lines={HERO.titleLines} />
        </div>
        <RequestBar className="mx-3 mb-3 md:mx-[54px] md:mb-[43px]" />
      </Frame>
      <About />
      <Services />
      <Philosophy />
      <Events />
      <Experiences />
      <Reviews />
      <Packages />
      <Arrival />
    </>
  )
}

function About() {
  return (
    <Section labelledBy="about-title">
      <div className="grid gap-12 md:grid-cols-[1.15fr_1fr] md:gap-20">
        <Reveal>
          <p className="caps mb-6 text-brand-deep">{HOME.about.eyebrow}</p>
          <h2 id="about-title" className="font-display text-title font-normal text-balance md:text-[52px] md:leading-[1.1]">
            {HOME.about.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5 text-[17px] leading-relaxed text-muted md:pt-12">
          {HOME.about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ArrowLink to="/biografia" className="mt-3 self-start">
            {HOME.about.cta}
          </ArrowLink>
        </Reveal>
      </div>
      <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-24 md:grid-cols-4 md:gap-10">
        {HOME.about.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <Stat value={s.value} label={s.label} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Services() {
  return (
    <Section tone="surface" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        eyebrow={HOME.services.eyebrow}
        title={HOME.services.title}
        intro={HOME.services.intro}
        action={<ArrowLink to="/servizi">{HOME.services.cta}</ArrowLink>}
      />
      <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
        {SERVICES.slice(0, 3).map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.08} className="w-[82%] shrink-0 snap-start md:w-auto">
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Philosophy() {
  return (
    <Section labelledBy="philosophy-title">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <Reveal className="relative">
          <Photo image={PHILOSOPHY.image} ratio="5/4" className="rounded-[var(--radius-xs)]" />
          <div className="absolute -right-6 -bottom-12 hidden w-[34%] border-[6px] border-snow shadow-[var(--shadow-card)] md:block">
            <Photo image={PHILOSOPHY.image2} ratio="3/4" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading id="philosophy-title" eyebrow={HOME.philosophy.eyebrow} title={HOME.philosophy.title} intro={PHILOSOPHY.body[0]} />
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6">
            {PHILOSOPHY.stats.map((f) => (
              <div key={f.label} className="border-t border-line pt-4">
                <dt className="text-[15px] text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-[28px]">{f.value}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink to="/filosofia" className="mt-10">
            {HOME.philosophy.cta}
          </ArrowLink>
        </Reveal>
      </div>
    </Section>
  )
}

function Events() {
  return (
    <Section tone="dusk" labelledBy="events-title">
      <SectionHeading id="events-title" tone="light" eyebrow={HOME.events.eyebrow} title={HOME.events.title} action={<ArrowLink to="/eventi" tone="light">{HOME.events.cta}</ArrowLink>} />
      <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
        {EVENT_FORMATS.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.1} className="group">
            <Photo image={v.image} ratio="3/2" zoom className="rounded-[var(--radius-xs)]" />
            <p className="caps mt-6 text-white/70">{v.kind}</p>
            <h3 className="mt-2 font-display text-[34px]">{v.name}</h3>
            <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-white/75">{v.description}</p>
            <p className="mt-4 text-[15px] text-white/90">{v.includes.join(' · ')}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Experiences() {
  return (
    <Section labelledBy="exp-title">
      <SectionHeading id="exp-title" eyebrow={HOME.experiences.eyebrow} title={HOME.experiences.title} action={<ArrowLink to="/esperienze">{HOME.experiences.cta}</ArrowLink>} />
      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {EXPERIENCES.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
      <p className="mt-10 text-[15px] text-muted">Tutte le esperienze sono su richiesta: scrivi per un preventivo su misura.</p>
    </Section>
  )
}

function Reviews() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((i + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <section aria-label="Recensioni" className="relative overflow-hidden bg-brand-soft py-20 md:py-28">
      <Container className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div className="min-h-[260px] max-w-4xl md:min-h-[240px]">
          <p className="caps mb-8 text-brand-deep">{REVIEWS_TITLE}</p>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }}>
              <Quote {...t} />
            </motion.div>
          </AnimatePresence>
        </div>
        {TESTIMONIALS.length > 1 && (
          <div className="flex items-center gap-3">
            <IconButton aria-label="Recensione precedente" onClick={() => go(-1)} className="border border-line-strong">
              <ChevronLeft className="size-5" strokeWidth={1.25} />
            </IconButton>
            <p className="w-12 text-center text-sm text-muted tabular-nums" aria-live="polite">
              {i + 1} / {TESTIMONIALS.length}
            </p>
            <IconButton aria-label="Recensione successiva" onClick={() => go(1)} className="border border-line-strong">
              <ChevronRight className="size-5" strokeWidth={1.25} />
            </IconButton>
          </div>
        )}
      </Container>
    </section>
  )
}

function Packages() {
  return (
    <Section labelledBy="packages-title">
      <SectionHeading id="packages-title" eyebrow={HOME.packages.eyebrow} title={HOME.packages.title} action={<ArrowLink to="/pacchetti">{HOME.packages.cta}</ArrowLink>} />
      <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <PackageCard pkg={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Arrival() {
  return (
    <div className="pb-0">
      <Frame image="marche" height="short" position="50% 55%" dim={0.25}>
        <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
          <p className="caps mb-5 text-white/85">{HOME.arrival.eyebrow}</p>
          <FrameTitle as="h2" lines={['Dalle colline al mare']} className="!text-[clamp(2.4rem,1.2rem+4vw,5rem)]" />
          <ArrowLink to="/contatti" tone="light" className="mt-8">
            {HOME.arrival.cta}
          </ArrowLink>
        </div>
      </Frame>
      <Container className="grid gap-10 py-16 sm:grid-cols-2 md:grid-cols-4 md:py-20">
        {AREAS.map((a) => (
          <div key={a.title} className="border-t border-line pt-5">
            <h3 className="font-display text-[24px]">{a.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.body}</p>
          </div>
        ))}
      </Container>
    </div>
  )
}
