import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/home'
import Inscricao from './pages/inscricao'
import Servicos from './pages/servicos'
import Sobre from './pages/sobre'
import './styles/main.css'
import './styles/components.css'
import './styles/responsive.css'
import Admin from './pages/admin/admin'
function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/inscricao" element={<Inscricao />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/admin" element={<Admin />} />
            
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

