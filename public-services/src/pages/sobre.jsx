import React from 'react'

const Sobre = () => {
  return (
    <div className="sobre-page">
      <section className="page-hero">
        <div className="container">
          <h1>Sobre Nós</h1>
          <p>Conheça nossa missão de transformar cidades em ambientes mais sustentáveis</p>
        </div>
      </section>

      <section className="sobre-content">
        <div className="container">
          <div className="sobre-grid">
            <div className="sobre-text">
              <h2>Nossa Missão</h2>
              <p>
                Somos uma plataforma dedicada à transformação das cidades em ambientes 
                mais inteligentes, sustentáveis e humanos. Através da tecnologia e 
                inovação, buscamos soluções que melhorem a qualidade de vida dos 
                cidadãos enquanto preservamos o meio ambiente.
        
              </p>
              
              <h2>Nossa Visão</h2>
              <p>
                Ser referência em gestão pública inteligente, criando cidades que 
                harmonizem desenvolvimento econômico, social e ambiental.
              </p>

              <h2>Nossos Valores</h2>
              <ul>
                <li>Sustentabilidade</li>
                <li>Inovação</li>
                <li>Transparência</li>
                <li>Colaboração</li>
                <li>Responsabilidade Social</li>
              </ul>
            </div>
            
            <div className="sobre-image">
              <div className="image-placeholder">
                <i className="fas fa-city"></i>
                <p>Imagem representativa da cidade sustentável</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Sobre