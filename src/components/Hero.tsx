import { Share2 } from 'lucide-react'
import business from '../config/business'
import { ART_H, ART_W, heroArt } from '../lib/heroArt'
import ContactActions from './ContactActions'
import './hero.css'

/** Top of the page, after the printed card: photos in their hexagons, the underlined name, the contact actions. */
export default function Hero({ onShare }: { onShare: () => void }) {
  const { company, logo } = business

  return (
    <header className="relative isolate overflow-hidden bg-cream">
      <button
        type="button"
        onClick={onShare}
        aria-label="Partager la carte"
        className="pressable absolute top-[max(1rem,env(safe-area-inset-top))] right-5 z-10 grid size-11 place-items-center rounded-full bg-surface text-berry ring-1 ring-line hover:ring-berry/40"
      >
        <Share2 size={17} strokeWidth={1.9} />
      </button>

      <div className="container-x pb-10 lg:grid lg:min-h-[640px] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:py-14">
        <svg
          viewBox={`0 0 ${ART_W} ${ART_H}`}
          aria-hidden
          className="hero-art"
          dangerouslySetInnerHTML={{ __html: heroArt(business) }}
        />

        <div className="mx-auto w-full max-w-[420px] text-center">
          <h1 className="rise-in" aria-label={`${company.name}, ${logo.secondary}`}>
            <span className="inline-block border-b-2 border-berry px-1 pb-1.5 font-script text-[clamp(2.5rem,12.5vw,3.5rem)] leading-[1.1] text-berry">{logo.primary}</span>
            <span className="mt-2 block font-logo text-[21px] leading-tight font-semibold text-berry">{logo.secondary}</span>
          </h1>
          <p className="rise-in mt-2 text-[14.5px] text-muted" style={{ animationDelay: '0.08s' }}>{company.eyebrow}</p>
          <div className="rise-in mt-5" style={{ animationDelay: '0.14s' }}>
            <ContactActions />
          </div>
        </div>
      </div>
    </header>
  )
}
