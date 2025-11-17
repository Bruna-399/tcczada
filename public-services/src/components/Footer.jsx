import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Aura Verde</h3>
            <p>Gestão pública inteligente para um futuro melhor e cada vez mais sustentável!</p>
          </div>
          
          <div className="footer-section">
            <h4>Acesso Rápido</h4>
            <ul>
              <li><a href="/">Início</a></li>
              <li><a href="/participante">Participante</a></li>
              <li><a href="/servicos">Serviços</a></li>
              <li><a href="/sobre">Sobre</a></li>
              <li><a href="/inscricao">Cadastro</a></li>
              <li><a href="/admin">Admin</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contato</h4>
            <p><i className="fas fa-envelope"></i> ra52748689836@acaonsfatima.org.br</p>
            <p><i className="fas fa-envelope"></i> ra59018370886@acaonsfatima.org.br</p>
            <p><i className="fas fa-phone"></i> (11) 1234-5678</p>
          </div>
        </div>
        
        <div className="footer-bottom"> 
          <p>&copy; 2025 Cidade Sustentável. Todos os direitos reservados. Instituto Social Nossa Senhora de Fátima </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer