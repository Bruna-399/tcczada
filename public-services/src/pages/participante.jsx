import React from 'react'
import '../styles/participante.css'

const ParticipacaoCidada = () => {
  const plataformas = [
    {
      titulo: "Portal do Cidadão",
      subtitulo: "Acesso a serviços públicos online",
      icone: "👤",
      itens: [
        "✓ Perfil único do cidadão",
        "✓ Solicitação de serviços", 
        "✓ Acompanhamento de protocolos"
      ],
      cor: "#2E86AB"
    },
    {
      titulo: "Orçamento Participativo",
      subtitulo: "Votação online para priorização de projetos", 
      icone: "🗳️",
      itens: [
        "✓ Propostas da comunidade",
        "✓ Votação segura",
        "✓ Mapa de projetos"
      ],
      cor: "#A23B72"
    },
    {
      titulo: "Ouvidoria Inteligente",
      subtitulo: "Canal para sugestões e reclamações",
      icone: "📢",
      itens: [
        "✓ Múltiplos canais",
        "✓ Categorização por IA",
        "✓ Geolocalização de problemas"
      ],
      cor: "#F18F01"
    },
    {
      titulo: "Laboratório de Inovação",
      subtitulo: "Co-criação de soluções urbanas",
      icone: "💡", 
      itens: [
        "✓ Hackathons cívicos",
        "✓ Dados abertos",
        "✓ Parcerias com universidades"
      ],
      cor: "#C73E1D"
    }
  ]

  const beneficios = [
    {
      titulo: "Maior Transparência",
      descricao: "Acesso facilitado a informações governamentais e acompanhamento de políticas públicas",
      icone: "🔍"
    },
    {
      titulo: "Empoderamento", 
      descricao: "Cidadãos participam ativamente das decisões que afetam suas comunidades",
      icone: "💪"
    },
    {
      titulo: "Inovação Colaborativa",
      descricao: "Co-criação de soluções urbanas com participação da sociedade civil",
      icone: "🤝"
    }
  ]

  return (
    <div className="participacao-page">
      <header className="participacao-header">
        <div className="container">
          <h1>Participação Cidadã</h1>
          <p>Plataformas para engajamento cívico e co-criação de soluções urbanas</p>
        </div>
      </header>

      <section className="plataformas-section">
        <div className="container">
          <div className="plataformas-grid">
            {plataformas.map((plataforma, index) => (
              <div key={index} className="plataforma-card">
                <div className="plataforma-header">
                  <div className="plataforma-icon" style={{ backgroundColor: plataforma.cor }}>
                    {plataforma.icone}
                  </div>
                  <div className="plataforma-titulos">
                    <h3>{plataforma.titulo}</h3>
                    <p>{plataforma.subtitulo}</p>
                  </div>
                </div>
                <div className="plataforma-itens">
                  {plataforma.itens.map((item, itemIndex) => (
                    <div key={itemIndex} className="plataforma-item">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="beneficios-section">
        <div className="container">
          <h2 className="section-title">Benefícios da Participação Cidadã</h2>
          <div className="beneficios-grid">
            {beneficios.map((beneficio, index) => (
              <div key={index} className="beneficio-card">
                <div className="beneficio-icon">{beneficio.icone}</div>
                <h3>{beneficio.titulo}</h3>
                <p>{beneficio.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="participacao-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Aura Verde</h3>
              <p>Cidades Sustentáveis</p>
            </div>
            
            <div className="footer-nav">
              <h4>Navegação</h4>
              <ul>
                <li>Início</li>
                <li>Gestão de Recursos</li>
                <li>Participação Cidadã</li>
                <li>Sobre o Site</li>
                <li>Cadastro</li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4>Contato</h4>
              <p>contato@auraverde.com.br</p>
              <p>São Paulo, SP - Brasil</p>
            </div>

            <div className="footer-social">
              <h4>Redes Sociais</h4>
              <p>Acompanhe nossas novidades e projetos</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2025 Aura Verde - Cidades Sustentáveis. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ParticipacaoCidada