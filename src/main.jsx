import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import sec_file from './sec_file.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <App></App>
      <sec_file></sec_file>
    </div>
  </StrictMode>,
)
