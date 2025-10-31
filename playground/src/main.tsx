import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Em desenvolvimento local, use o caminho relativo
// Quando publicado no npm, os usuários usarão: import 'oms-ui-components/styles.css'
import '../../dist/index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
