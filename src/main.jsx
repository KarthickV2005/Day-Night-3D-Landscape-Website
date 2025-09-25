import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DayNightLandscape from './DayNightLandscape'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DayNightLandscape />
  </React.StrictMode>
)
