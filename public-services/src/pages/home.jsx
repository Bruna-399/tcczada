import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="home">
      {}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Cidade Inteligente, Vida Sustentável</h1>
            <p>Transforme sua cidade com soluções inovadoras de gestão pública</p>
            <Link to="/inscricao" className="btn-primary btn-large">
              Começar Agora
            </Link>
          </div>
        </div>
      </section>

      {}
      <section className="features">
        <div className="container">
          <h2>Nossas Soluções</h2>
          <div className="features-grid">
            <div className="feature-card">
              <i className="fas fa-recycle"></i>
              <h3>Gestão de Resíduos</h3>
              <p>Sistema inteligente de coleta e reciclagem</p>
            </div>
            
            <div className="feature-card">
              <i className="fas fa-bolt"></i>
              <h3>Energia Limpa</h3>
              <p>Implementação de fontes renováveis de energia</p>
            </div>
            
            <div className="feature-card">
              <i className="fas fa-tree"></i>
              <h3>Áreas Verdes</h3>
              <p>Planejamento e manutenção de parques urbanos</p>
            </div>
            
            <div className="feature-card">
              <i className="fas fa-car"></i>
              <h3>Mobilidade</h3>
              <p>Transporte público eficiente e sustentável</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <h3>50+</h3>
              <p>Cidades Atendidas</p>
            </div>
            <div className="stat">
              <h3>1M+</h3>
              <p>Cidadãos Beneficiados</p>
            </div>
            <div className="stat">
              <h3>30%</h3>
              <p>Redução de Custos</p>
            </div>
            <div className="stat">
              <h3>85%</h3>
              <p>Satisfação dos Usuários</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home