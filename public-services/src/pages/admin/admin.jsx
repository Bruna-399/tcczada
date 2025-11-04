import React, { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';
import UserTable from './components/UserTable';
import AdminFilters from './components/AdminFilters';
import AdminStats from './components/AdminStats';
import './Admin.css';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    cidade: '',
    estado: '',
    tipo: '',
    page: 1,
    limit: 10
  });
  const [pagination, setPagination] = useState({});
  const [stats, setStats] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  useEffect(() => {
    loadUsers();
    loadStats();
  }, [filters]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await userAPI.list(filters);
      setUsers(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError('Erro ao carregar usuários');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await userAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Erro ao carregar estatísticas:', err);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const handleExportCSV = () => {
    const headers = ['Nome', 'Email', 'Telefone', 'Cidade', 'Estado', 'Tipo', 'Data Cadastro'];
    const csvData = users.map(user => [
      user.nome,
      user.email,
      user.telefone,
      user.cidade,
      user.estado,
      user.tipo_cadastro,
      new Date(user.created_at).toLocaleDateString('pt-BR')
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cadastros-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading && users.length === 0) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="loading">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Carregando dados...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Painel Administrativo</h1>
          <p>Gerencie as inscrições do programa Cidade Sustentável</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <i className="fas fa-exclamation-triangle"></i>
            {error}
            <button onClick={loadUsers} className="btn-retry">
              Tentar Novamente
            </button>
          </div>
        )}

        {/* Estatísticas */}
        {stats && <AdminStats stats={stats} />}

        {/* Filtros */}
        <AdminFilters 
          filters={filters}
          onFilterChange={handleFilterChange}
          onExport={handleExportCSV}
        />

        {/* Tabela de Usuários */}
        <UserTable
          users={users}
          loading={loading}
          onViewUser={handleViewUser}
          pagination={pagination}
          onPageChange={handlePageChange}
        />

        {/* Modal de Detalhes do Usuário */}
        {showUserModal && selectedUser && (
          <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Detalhes do Cadastro</h2>
                <button 
                  className="modal-close"
                  onClick={() => setShowUserModal(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              
              <div className="modal-body">
                <div className="user-details">
                  <div className="detail-group">
                    <label>Nome:</label>
                    <span>{selectedUser.nome}</span>
                  </div>
                  
                  <div className="detail-group">
                    <label>Email:</label>
                    <span>{selectedUser.email}</span>
                  </div>
                  
                  <div className="detail-group">
                    <label>Telefone:</label>
                    <span>{selectedUser.telefone}</span>
                  </div>
                  
                  <div className="detail-group">
                    <label>Localização:</label>
                    <span>{selectedUser.cidade} - {selectedUser.estado}</span>
                  </div>
                  
                  <div className="detail-group">
                    <label>Tipo de Cadastro:</label>
                    <span className={`badge badge-${selectedUser.tipo_cadastro}`}>
                      {selectedUser.tipo_cadastro}
                    </span>
                  </div>
                  
                  <div className="detail-group">
                    <label>Data de Cadastro:</label>
                    <span>
                      {new Date(selectedUser.created_at).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  
                  {selectedUser.mensagem && (
                    <div className="detail-group">
                      <label>Mensagem:</label>
                      <p className="user-message">{selectedUser.mensagem}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="modal-footer">
                <button 
                  className="btn-primary"
                  onClick={() => setShowUserModal(false)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;