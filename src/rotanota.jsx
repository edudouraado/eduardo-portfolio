import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fontes'
import './index.css'
import PaginaRotanota from './PaginaRotanota.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PaginaRotanota />
  </StrictMode>,
)
