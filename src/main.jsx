import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ZapProvider } from '@zap-socket/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ZapProvider url='ws://localhost:8000/'>
      <App />
    </ZapProvider>
  </StrictMode>,
)
