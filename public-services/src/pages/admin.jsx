import React, { useState, useEffect } from 'react'
import '../styles/admin.css'

const Admin = () => {
  const [inscricoes, setInscricoes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState('')

  useEffect(() => {
    carregarInscricoes()
  }, [])

  const carregarInscricoes = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/inscricoes')
      const data = await response.json()
      if (data.success) {
        setInscricoes(data.inscricoes)
      }
    } catch (error) {
      console.error('Erro ao carregar inscrições:', error)
    } finally {
      setLoading(false)
    }
  }

  const excluirInscricao = async (id) => {
    if (window.confirm('EXCLUIR MESMO?')) {
      try {

        const novasInscricoes = inscricoes.filter(inscricao => inscricao.id !== id);
        setInscricoes(novasInscricoes);
        
        fetch(`http://localhost:3000/api/inscricoes/${id}`, {
          method: 'DELETE',
          mode: 'cors'
        })
        .then(response => {
          if (!response.ok) {
            console.log(' Backend falhou mas já removemos da lista');
          } else {
            console.log('Backend confirmou exclusão');
          }
        })
        .catch(error => {
          console.log('Erro de rede, mas cadastro já foi removido');
        });
        
        alert(' Cadastro excluído!');
        
      } catch (error) {
        console.error('Erro inesperado:', error);
      }
    }
  };
  const inscricoesFiltradas = inscricoes.filter(inscricao =>
    inscricao.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    inscricao.email.toLowerCase().includes(filtro.toLowerCase()) ||
    inscricao.tipo_cadastro.toLowerCase().includes(filtro.toLowerCase())
  )

  const formatarData = (dataString) => {
    if (!dataString) return 'Data inválida';
    
    try {
      const data = new Date(dataString);
      
      if (isNaN(data.getTime())) {
        return 'Data inválida';
      }
      
      return data.toLocaleDateString('pt-BR');
    } catch (error) {
      console.error('Erro ao formatar data:', error, dataString);
      return 'Data inválida';
    }
  }
  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="container">
          <h1>Painel Administrativo</h1>
          <p>Gerenciamento de Cadastros</p>
        </div>
      </header>

      <section className="admin-content">
        <div className="container">
          <div className="admin-stats">
            <div className="stat-card">
              <div className="stat-number">{inscricoes.length}</div>
              <div className="stat-label">Total de Cadastros</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {inscricoes.filter(i => i.tipo_cadastro === 'Gestor Público').length}
              </div>
              <div className="stat-label">Gestores Públicos</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {inscricoes.filter(i => i.tipo_cadastro === 'Cidadão Engajado').length}
              </div>
              <div className="stat-label">Cidadãos Engajados</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {inscricoes.filter(i => i.tipo_cadastro === 'Especialista').length}
              </div>
              <div className="stat-label">Especialistas</div>
            </div>
          </div>

          <div className="admin-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Buscar por nome, email ou tipo..."
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
                className="search-input"
              />
            </div>
            <button onClick={carregarInscricoes} className="refresh-btn">
              Atualizar
            </button>
          </div>

          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Telefone</th>
                  <th>Cidade/Estado</th>
                  <th>Tipo</th>
                  <th>Data</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {inscricoesFiltradas.map((inscricao) => (
                  <tr key={inscricao.id}>
                    <td>{inscricao.id}</td>
                    <td>{inscricao.nome}</td>
                    <td>{inscricao.email}</td>
                    <td>{inscricao.telefone}</td>
                    <td>{inscricao.cidade}/{inscricao.estado}</td>
                    <td>
                      <span className={`tipo-badge tipo-${inscricao.tipo_cadastro.toLowerCase().replace(' ', '-')}`}>
                        {inscricao.tipo_cadastro}
                      </span>
                    </td>
                    <td>{formatarData(inscricao.data_inscricao)}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-view"
                          onClick={() => alert(`Mensagem: ${inscricao.mensagem || 'Nenhuma mensagem'}`)}
                        >
                          Ver
                        </button>
                        <button 
                          className="btn-delete"
                          onClick={() => excluirInscricao(inscricao.id)}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {inscricoesFiltradas.length === 0 && (
              <div className="no-data">
                {filtro ? 'Nenhum resultado encontrado para a busca.' : 'Nenhum cadastro encontrado.'}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Admin