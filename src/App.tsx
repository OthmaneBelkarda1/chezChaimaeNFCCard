import { useCallback, useState } from 'react'
import Hero from './components/Hero'
import OrderSection from './components/OrderSection'
import LocationSection from './components/LocationSection'
import ShareModal from './components/ShareModal'

/** NFC business card: name and contact actions, honeycomb of pastries that writes the order, address. */
export default function App() {
  const [shareOpen, setShareOpen] = useState(false)
  const openShare = useCallback(() => setShareOpen(true), [])
  const closeShare = useCallback(() => setShareOpen(false), [])

  return (
    <>
      <Hero onShare={openShare} />
      <main>
        <OrderSection />
        <LocationSection />
      </main>
      <ShareModal open={shareOpen} onClose={closeShare} />
    </>
  )
}
