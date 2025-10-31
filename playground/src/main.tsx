import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@blueprintjs/icons/lib/css/blueprint-icons.css'
import '@blueprintjs/core/lib/css/blueprint.css'
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css'
import '@blueprintjs/datetime/lib/css/blueprint-datetime.css'
import '@blueprintjs/select/lib/css/blueprint-select.css'
import 'react-loading-skeleton/dist/skeleton.css'
import 'slick-carousel/slick/slick-theme.css'
import '@iconscout/unicons/css/line.css'

import '../../dist/index.css'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
