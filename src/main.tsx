import { createRoot, hydrateRoot } from 'react-dom/client'
import Root from './Root'
import './index.css'

const root = document.getElementById('root')!
// The production page already holds the HTML (see prerender.tsx); the dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, <Root />)
else createRoot(root).render(<Root />)
