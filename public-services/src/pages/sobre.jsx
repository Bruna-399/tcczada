import React from 'react'
import '../styles/sobre.css'

const Sobre = () => {
  const valores = [
    {
      icone: "🌱",
      titulo: "Sustentabilidade",
      descricao: "Compromisso com soluções que preservam o meio ambiente para as futuras gerações"
    },
    {
      icone: "💡",
      titulo: "Inovação",
      descricao: "Busca constante por tecnologias e metodologias inovadoras na gestão pública"
    },
    {
      icone: "🔍",
      titulo: "Transparência",
      descricao: "Atuação aberta e clara em todos os processos e decisões"
    },
    {
      icone: "🤝",
      titulo: "Colaboração",
      descricao: "Trabalho em conjunto com governo, sociedade e setor privado"
    },
    {
      icone: "🌍",
      titulo: "Responsabilidade Social",
      descricao: "Compromisso com o desenvolvimento social e qualidade de vida urbana"
    }
  ]

  const ofertas = [
    {
      titulo: "Conhecimento Estruturado",
      descricao: "Frameworks, metodologias e boas práticas internacionais adaptadas para a realidade brasileira de administração pública",
      icone: "📚"
    },
    {
      titulo: "Casos Práticos",
      descricao: "Análise de experiências bem-sucedidas ao redor do mundo com resultados mensuráveis e lições aplicáveis",
      icone: "📊"
    },
    {
      titulo: "Conexão e Colaboração",
      descricao: "Espaço para troca de experiências, networking e co-criação entre gestores, especialistas e cidadãos",
      icone: "🌐"
    }
  ]

  return (
    <div className="sobre-page">
      <section className="page-hero">
        <div className="container">
          <h1>Sobre Nós</h1>
          <p>Conheça nossa missão de transformar cidades em ambientes mais sustentáveis</p>
        </div>
      </section>

      <section className="missao-visao">
        <div className="container">
          <div className="missao-visao-grid">
            <div className="card-missao">
              <div className="card-icon">🎯</div>
              <h2>Nossa Missão</h2>
              <p>
                Somos uma plataforma dedicada à transformação das cidades em ambientes 
                mais inteligentes, sustentáveis e humanos. Através da tecnologia e 
                inovação, buscamos soluções que melhorem a qualidade de vida dos 
                cidadãos enquanto preservamos o meio ambiente.
              </p>
            </div>

            <div className="card-visao">
              <div className="card-icon">👁️</div>
              <h2>Nossa Visão</h2>
              <p>
                Ser referência em gestão pública inteligente no Brasil, criando cidades que 
                harmonizem desenvolvimento econômico, social e ambiental inspirando transformação urbana em todo o território nacional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="valores-section">
        <div className="container">
          <h2 className="section-title">Nossos Valores</h2>
          <div className="valores-grid">
            {valores.map((valor, index) => (
              <div key={index} className="valor-card">
                <div className="valor-icon">{valor.icone}</div>
                <h3>{valor.titulo}</h3>
                <p>{valor.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="oferta-section">
        <div className="container">
          <h2 className="section-title">O que Oferecemos</h2>
          <div className="oferta-grid">
            {ofertas.map((oferta, index) => (
              <div key={index} className="oferta-card">
                <div className="oferta-icon">{oferta.icone}</div>
                <h3>{oferta.titulo}</h3>
                <p>{oferta.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Sobre