import { renderToString } from 'react-dom/server'
import Root from './Root'

/** Called by vite.config.ts at build time, so that the card shows before any JavaScript runs. */
export const render = () => renderToString(<Root />)
