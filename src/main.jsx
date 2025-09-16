import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Home/Home.jsx'
import Header from './Home/Header.jsx'
import Footer from './Home/Footer.jsx'
import HeroComponent from './Home/HeroComponent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
