import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import LearningPage from './LearningPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LearningPage />
  </StrictMode>,
)
