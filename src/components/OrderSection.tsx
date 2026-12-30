import { useState } from 'react'
import business from '../config/business'
import { messageLink } from '../lib/links'
import { PASTRIES } from '../lib/pastries'
import Reveal from './ui/Reveal'
import { WhatsAppIcon } from './ui/icons'
import './comb.css'

/** A honeycomb of pastries, the hexagons of the printed card: what the visitor touches is written in the WhatsApp message. */
export default function OrderSection() {
  const { order } = business
  const [picked, setPicked] = useState<string[]>([])
  const [timing, setTiming] = useState('')

  const toggle = (title: string) => setPicked((list) => (list.includes(title) ? list.filter((t) => t !== title) : [...list, title]))
  const message = [order.greeting, ...picked.map((t) => `• ${t}`), timing && `Pour quand : ${timing}`].filter(Boolean).join('\n')

  return (
    <section id="commande" aria-labelledby="commande-title" className="bg-[#FFF3DE] py-12 text-[#23283A] lg:py-20">
      <div className="container-x lg:grid lg:grid-cols-2 lg:items-center lg:gap-14">
        <Reveal>
          <h2 id="commande-title" className="font-logo text-[clamp(1.75rem,7.6vw,2.6rem)] leading-[1.12] font-bold text-balance">
            {order.title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5A5B69]">{order.subtitle}</p>
          <div role="group" aria-labelledby="commande-title" className="comb">
            {order.items.map((item) => (
              <button key={item.id} type="button" aria-pressed={picked.includes(item.title)} onClick={() => toggle(item.title)} className="comb-cell">
                <svg viewBox="0 0 100 100" aria-hidden dangerouslySetInnerHTML={{ __html: PASTRIES[item.id] }} />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-8 lg:mt-0">
          <fieldset>
            <legend className="text-[15px] font-semibold">{order.timingLabel}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {order.timings.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={timing === t}
                  onClick={() => setTiming((current) => (current === t ? '' : t))}
                  className={`pressable h-11 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap ring-1 ${timing === t ? 'bg-[#23283A] text-white ring-[#23283A]' : 'bg-white ring-[#D9CBB0] hover:ring-[#23283A]'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          {/* The message as it will be sent. */}
          <p aria-live="polite" className="mt-6 rounded-2xl rounded-br-md bg-[#D9FDD3] p-4 text-[14.5px] leading-relaxed whitespace-pre-line">
            {message}
          </p>
          <a
            href={messageLink(business, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable mt-3 flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] text-[15.5px] font-semibold text-[#0b2a17] hover:brightness-105"
          >
            <WhatsAppIcon size={21} />
            {order.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
