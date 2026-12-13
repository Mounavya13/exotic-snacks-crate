import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './motionPreference'
import App from './App'
import { loadPage, resolvePage } from './routes'
import './styles/base.css'
import './styles/hero.css'
import './styles/discovery.css'
import './styles/editorial.css'
import './styles/storefront.css'
import './styles/mascot.css'

const root = document.getElementById('root')!
const path = location.pathname.replace(/\/+$/, '') || '/'
const { id } = resolvePage(path)

void loadPage(id).then((Page) => {
  const app = <StrictMode><BrowserRouter><App initialId={id} InitialPage={Page} /></BrowserRouter></StrictMode>
  if (root.hasChildNodes() && root.dataset.path === path && !(path === '/search' && location.search)) hydrateRoot(root, app)
  else createRoot(root).render(app)
})

