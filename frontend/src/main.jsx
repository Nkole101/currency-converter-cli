import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// registerType: 'autoUpdate' (vite.config.js) installs and activates a new
// service worker as soon as one is available. That swaps the cache, but the
// already-open tab keeps running on the old JS until it reloads, so without
// this listener users only get the update on their *next* visit.
if ('serviceWorker' in navigator) {
  let reloaded = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded) return
    reloaded = true
    window.location.reload()
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
