import React from 'react'

const Servicos = () => {
  const servicos = [
    {
      icon: 'fas fa-recycle',
      title: 'Gestão de Resíduos',
      description: 'Sistema inteligente de coleta seletiva e reciclagem'
    },
    {
      icon: 'fas fa-bolt',
      title: 'Energia Sustentável',
      description: 'Implementação de energia solar e eólica'
    },
    {
      icon: 'fas fa-tree',
      title: 'Preservação Ambiental',
      description: 'Gestão de áreas verdes e reflorestamento'
    },
    {
      icon: 'fas fa-car',
      title: 'Mobilidade Urbana',
      description: 'Transporte público eficiente e ciclovias'
    },
    {
      icon: 'fas fa-water',
      title: 'Gestão Hídrica',
      description: 'Sistemas inteligentes de água e esgoto'
    },
    {
      icon: 'fas fa-building',
      title: 'Urbanização Sustentável',
      description: 'Planejamento urbano ecológico'
    }
  ]

  return (
    <div className="servicos-page">
      <section className="page-hero">
        <div className="container">
          <h1>Nossos Serviços</h1>
          <p>Soluções inovadoras para cidades mais inteligentes e sustentáveis</p>
        </div>
      </section>

      <section className="servicos-details">
        <div className="container">
          <div className="servicos-grid">
            {servicos.map((servico, index) => (
              <div key={index} className="servico-card">
                <i className={servico.icon}></i>
                <h3>{servico.title}</h3>
                <p>{servico.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Servicos