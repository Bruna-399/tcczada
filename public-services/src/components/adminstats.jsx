import React from 'react';

const AdminStats = ({ stats }) => {
  return (
    <div className="admin-stats">
      <div className="stat-card">
        <i className="fas fa-users stat-icon primary"></i>
        <div className="stat-value">{stats.totalUsers}</div>
        <div className="stat-label">Total de Cadastros</div>
      </div>
      
      <div className="stat-card">
        <i className="fas fa-map stat-icon success"></i>
        <div className="stat-value">{stats.usersByState?.length || 0}</div>
        <div className="stat-label">Estados Atendidos</div>
      </div>
      
      <div className="stat-card">
        <i className="fas fa-chart-pie stat-icon info"></i>
        <div className="stat-value">{stats.usersByType?.length || 0}</div>
        <div className="stat-label">Tipos de Cadastro</div>
      </div>
      
      <div className="stat-card">
        <i className="fas fa-calendar stat-icon warning"></i>
        <div className="stat-value">
          {new Date().getFullYear()}
        </div>
        <div className="stat-label">Ano de Referência</div>
      </div>
    </div>
  );
};

export default AdminStats;