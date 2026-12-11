import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Awards from './Awards.jsx'
import Kids from './Kids.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/kids" element={<Kids />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)