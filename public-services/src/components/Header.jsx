import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <i className="fas fa-leaf"></i>
          <span>Aura Verde</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Início</Link>
          <Link to="/servicos" onClick={() => setIsMenuOpen(false)}>Serviços</Link>
          <Link to="/sobre" onClick={() => setIsMenuOpen(false)}>Sobre</Link>
          <Link to="/participante" onClick={() => setIsMenuOpen(false)}>Participante</Link>
          <Link to="/admin" onClick={() => setIsMenuOpen (false)}>Admin</Link>
          <Link to="/inscricao" className="btn-primary" onClick={() => setIsMenuOpen(false)}>
            Cadastrar
          </Link>
          {}
          
        </nav>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </header>
  )
}

export default Header