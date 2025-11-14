import './ParticipacaoTransparencia.css'

const ParticipacaoTransparencia = () => {
  const cards = [
    {
      titulo: "Portal do Cidadão",
      subtitulo: "Acesso a serviços públicos online",
      cor: "#2E86AB",
      icone: "👤",
      itens: [
        "✓ Perfil único do cidadão",
        "✓ Solicitação de serviços",
        "✓ Acompanhamento de protocolos"
      ],
      botao: "Acessar Portal"
    },
    {
      titulo: "Orçamento Participativo",
      subtitulo: "Votação online para priorização de projetos",
      cor: "#A23B72",
      icone: "🗳️",
      itens: [
        "✓ Propostas da comunidade",
        "✓ Votação segura",
        "✓ Mapa de projetos"
      ],
      botao: "Participar"
    },
    {
      titulo: "Ouvidoria Inteligente",
      subtitulo: "Canal para sugestões e reclamações",
      cor: "#F18F01",
      icone: "📢",
      itens: [
        "✓ Múltiplos canais",
        "✓ Categorização por IA",
        "✓ Geolocalização de problemas"
      ],
      botao: "Enviar Manifestação"
    },
    {
      titulo: "Laboratório de Inovação",
      subtitulo: "Co-criação de soluções urbanas",
      cor: "#C73E1D",
      icone: "💡",
      itens: [
        "✓ Hackathons cívicos",
        "✓ Dados abertos",
        "✓ Parcerias com universidades"
      ],
      botao: "Conhecer Projetos"
    }
  ]

  return (
    <div className="participacao-page">
      <div className="page-header">
        <h1>Participação e Transparência</h1>
        <p>Plataformas para engajamento cívico e co-criação</p>
      </div>

      <div className="cards-grid">
        {cards.map((card, index) => (
          <div key={index} className="card" style={{ borderTop: `4px solid ${card.cor}` }}>
            <div className="card-header">
              <div className="card-icon" style={{ backgroundColor: card.cor }}>
                {card.icone}
              </div>
              <div className="card-title">
                <h3>{card.titulo}</h3>
                <p>{card.subtitulo}</p>
              </div>
            </div>
            
            <div className="card-content">
              {card.itens.map((item, itemIndex) => (
                <div key={itemIndex} className="card-item">
                  {item}
                </div>
              ))}
            </div>

            <div className="card-footer">
              <button 
                className="card-btn"
                style={{ 
                  backgroundColor: card.cor,
                  borderColor: card.cor
                }}
              >
                {card.botao}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ParticipacaoTransparencia