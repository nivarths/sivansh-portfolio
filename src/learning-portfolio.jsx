import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { LearningPortfolio } from './LearningPortfolio.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LearningPortfolio />
  </StrictMode>,
)
