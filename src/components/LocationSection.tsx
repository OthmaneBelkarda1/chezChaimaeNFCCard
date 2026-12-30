import type { CSSProperties } from 'react'
import { Copy, Navigation } from 'lucide-react'
import business from '../config/business'
import { directionsLink, fullAddress, hasLocation, listingLink, mapEmbedLink, telLink } from '../lib/links'
import { useToast } from '../hooks/useToast'

/** Burgundy band, like the curve on the shop's counter: same tokens, colours swapped. */
const BAND = {
  '--color-cream': business.theme.primaryDark,
  '--color-plum': business.theme.surface,
  '--color-muted': business.theme.background,
  '--color-berry': business.theme.background,
  '--color-berry-dark': business.theme.soft,
  '--color-on-primary': business.theme.primaryDark,
  '--color-surface': business.theme.primary,
  '--color-line': '#A8485A',
} as CSSProperties

/** Rendered only when an address or a Google Maps link is configured. */
export default function LocationSection() {
  return hasLocation(business) ? <Location /> : null
}

function Location() {
  const toast = useToast()
  const { contact, company, shop, social } = business
  const address = fullAddress(business)
  const embed = mapEmbedLink(business)
  const listing = listingLink(business)
  const links = [
    ...(contact.phone ? [{ href: telLink(contact.phone), label: contact.phoneDisplay ?? contact.phone, external: false }] : []),
    ...social.map((p) => ({ href: p.url, label: p.handle ?? p.label, external: true })),
    ...(listing ? [{ href: listing, label: 'Horaires et avis Google', external: true }] : []),
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${company.name}, ${address}`)
      toast('Adresse copiée')
    } catch {
      toast(address)
    }
  }

  return (
    <section id="adresse" aria-labelledby="adresse-title" style={BAND} className="bg-cream pt-12 pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+2rem))] text-plum lg:py-20">
      <div className="container-x lg:grid lg:grid-cols-2 lg:gap-14">
        <div>
          {shop && (
            <img src={shop.src} alt={shop.alt} width={shop.width} height={shop.height} loading="lazy" decoding="async" className="mb-7 h-auto w-full rounded-2xl" />
          )}
          <h2 id="adresse-title" className="font-logo text-[clamp(1.75rem,7.6vw,2.6rem)] leading-[1.12] font-bold">Passez nous voir</h2>
          {contact.address && (
            <address className="mt-3 text-[16px] leading-relaxed not-italic">
              {contact.address.street}
              <br />
              <span className="text-muted">
                {contact.address.details}, {contact.address.postalCode} {contact.address.city}
              </span>
            </address>
          )}

          <div className={`mt-5 grid gap-2 ${contact.address ? 'grid-cols-[1fr_auto]' : ''}`}>
            <a
              href={directionsLink(business)}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable flex h-13 items-center justify-center gap-2 rounded-2xl bg-berry px-5 text-[15px] font-semibold text-on-primary hover:bg-berry-dark"
            >
              <Navigation size={16} strokeWidth={2} />
              Itinéraire
            </a>
            {contact.address && (
              <button
                type="button"
                onClick={copy}
                aria-label="Copier l’adresse"
                className="pressable flex h-13 items-center justify-center gap-2 rounded-2xl bg-surface px-4 text-[14px] font-semibold ring-1 ring-line hover:ring-berry/50"
              >
                <Copy size={16} strokeWidth={1.8} />
                Copier
              </button>
            )}
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex h-11 items-center text-[14.5px] font-semibold underline decoration-berry/60 underline-offset-4 hover:decoration-berry"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {embed && (
          <iframe
            src={embed}
            title={`Carte Google Maps : ${company.name}, ${address}`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="mt-6 block h-72 w-full rounded-2xl bg-surface lg:mt-0 lg:h-full"
          />
        )}
      </div>
    </section>
  )
}
