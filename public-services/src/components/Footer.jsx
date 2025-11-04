import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Cidade Sustentável</h3>
            <p>Gestão pública inteligente para um futuro melhor.</p>
          </div>
          
          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="/">Início</a></li>
              <li><a href="/servicos">Serviços</a></li>
              <li><a href="/sobre">Sobre</a></li>
              <li><a href="/inscricao">Cadastro</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contato</h4>
            <p><i className="fas fa-envelope"></i> contato@cidadesustentavel.gov.br</p>
            <p><i className="fas fa-phone"></i> (11) 1234-5678</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Cidade Sustentável. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer