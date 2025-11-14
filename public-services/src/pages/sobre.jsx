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
                Ser referência em gestão pública inteligente no Brasil, criando cidades que 
                harmonizem desenvolvimento econômico, social e ambiental inspirando transformação urbana em todo o território nacional.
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
            
            <div >
              <div >
                <i></i>
              
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            O que Oferecemos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-green-600 mb-4">
                Conhecimento Estruturado
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Frameworks, metodologias e boas práticas internacionais adaptadas para a realidade brasileira de administração pública
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-green-600 mb-4">
                Casos Práticos
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Análise de experiências bem-sucedidas ao redor do mundo com resultados mensuráveis e lições aplicáveis
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-green-600 mb-4">
                Conexão e Colaboração
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Espaço para troca de experiências, networking e co-criação entre gestores, especialistas e cidadãos
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


export default Sobre

