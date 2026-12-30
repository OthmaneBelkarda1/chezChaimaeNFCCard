import business from '../config/business'
import { messageLink } from '../lib/links'
import Reveal from './ui/Reveal'
import { WhatsAppIcon } from './ui/icons'
import './comb.css'

/** What the shop makes, as photos in the hexagons of the printed card, and one button to order. */
export default function ProductsSection() {
  const { products } = business

  return (
    <section id="produits" aria-labelledby="produits-title" className="bg-[#FFF3DE] py-12 text-[#23283A] lg:py-20">
      <div className="container-x lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-14">
        <Reveal className="lg:row-start-2">
          <h2 id="produits-title" className="font-logo text-[clamp(1.75rem,7.6vw,2.6rem)] leading-[1.12] font-bold text-balance">
            {products.title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5A5B69]">{products.subtitle}</p>
        </Reveal>

        <Reveal className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
          <ul className="comb">
            {products.items.map((item) => (
              <li key={item.title} className="comb-cell">
                <img src={item.photo} alt="" width={440} height={381} loading="lazy" decoding="async" />
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-8 lg:row-start-3">
          <a
            href={messageLink(business, products.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] text-[15.5px] font-semibold text-[#0b2a17] hover:brightness-105"
          >
            <WhatsAppIcon size={21} />
            {products.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
