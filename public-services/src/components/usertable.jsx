import React from 'react';

const UserTable = ({ users, loading, onViewUser, pagination, onPageChange }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getTipoLabel = (tipo) => {
    const labels = {
      'cidadão': 'Cidadão',
      'empresa': 'Empresa',
      'org público': 'Órgão Público',
      'ong': 'ONG'
    };
    return labels[tipo] || tipo;
  };

  if (users.length === 0 && !loading) {
    return (
      <div className="user-table-container">
        <div className="no-data">
          <i className="fas fa-inbox"></i>
          <h3>Nenhum cadastro encontrado</h3>
          <p>Tente ajustar os filtros ou verifique se há cadastros no sistema.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Cidade/Estado</th>
            <th>Tipo</th>
            <th>Data Cadastro</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>
                <div className="user-name">
                  {user.nome}
                </div>
              </td>
              <td>{user.email}</td>
              <td>{user.telefone}</td>
              <td>
                <div className="location">
                  <span className="city">{user.cidade}</span>
                  <span className="state">/{user.estado}</span>
                </div>
              </td>
              <td>
                <span className={`badge badge-${user.tipo_cadastro}`}>
                  {getTipoLabel(user.tipo_cadastro)}
                </span>
              </td>
              <td>{formatDate(user.created_at)}</td>
              <td>
                <div className="actions-cell">
                  <button 
                    className="btn-view"
                    onClick={() => onViewUser(user)}
                    title="Ver detalhes"
                  >
                    <i className="fas fa-eye"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginação */}
      {pagination && pagination.total > 1 && (
        <div className="pagination">
          <div className="pagination-info">
            Página {pagination.current} de {pagination.total} • 
            Total: {pagination.totalUsers} cadastros
          </div>
          
          <div className="pagination-controls">
            <button
              className="pagination-btn"
              onClick={() => onPageChange(pagination.current - 1)}
              disabled={pagination.current === 1}
            >
              <i className="fas fa-chevron-left"></i>
              Anterior
            </button>
            
            {[...Array(Math.min(5, pagination.total))].map((_, index) => {
              const page = index + 1;
              return (
                <button
                  key={page}
                  className={`pagination-btn ${pagination.current === page ? 'active' : ''}`}
                  onClick={() => onPageChange(page)}
                >
                  {page}
                </button>
              );
            })}
            
            <button
              className="pagination-btn"
              onClick={() => onPageChange(pagination.current + 1)}
              disabled={pagination.current === pagination.total}
            >
              Próxima
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTable;