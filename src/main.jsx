import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import ErrorBoundary from './engine/ErrorBoundary'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ErrorBoundary full>
        <App />
      </ErrorBoundary>
    </MotionConfig>
  </StrictMode>,
)
