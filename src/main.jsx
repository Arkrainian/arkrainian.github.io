import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import App from './App.jsx'

// The site used to live at /#/page. Send those old links to /page.
const oldPath = () => (window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : null)
if (oldPath()) window.history.replaceState(null, '', oldPath())
window.addEventListener('hashchange', () => { if (oldPath()) window.location.replace(oldPath()) })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
