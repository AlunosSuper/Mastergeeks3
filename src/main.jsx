import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Apresentacao from './Apresentacao'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Apresentacao />
  </StrictMode>,
)
