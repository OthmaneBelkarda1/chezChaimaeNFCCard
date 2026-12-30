import { StrictMode } from 'react'
import { LazyMotion, MotionConfig } from 'framer-motion'
import { ToastProvider } from './hooks/useToast'
import App from './App'

const loadFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

/** The whole page: same tree in the browser (main.tsx) and in the HTML written at build time (prerender.tsx). */
export default function Root() {
  return (
    <StrictMode>
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <App />
          </ToastProvider>
        </MotionConfig>
      </LazyMotion>
    </StrictMode>
  )
}
