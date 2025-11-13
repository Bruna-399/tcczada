import { pool } from '../config/database.js';

export const User = {

  create: async (userData) => {
    const {
      nome,
      email,
      telefone,
      cidade,
      estado,
      tipoCadastro = 'cidadão',
      mensagem = ''
    } = userData;

    const [result] = await pool.execute(
      `insert into users (nome, email, telefone, cidade, estado, tipo_cadastro, mensagem) 
       values (?, ?, ?, ?, ?, ?, ?)`,
      [nome, email, telefone, cidade, estado, tipoCadastro, mensagem]
    );

    return { id: result.insertId, ...userData };
  },

  findByEmail: async (email) => {
    const [rows] = await pool.execute(
      'select * from users where email = ? and ativo = true',
      [email]
    );
    return rows[0];
  },

  findAll: async (page = 1, limit = 10, filters = {}) => {
    const offset = (page - 1) * limit;
    let query = 'select * from users where ativo = true';
    let countQuery = 'select count(*) as total from users where ativo = true';
    const params = [];
    const countParams = [];

    if (filters.cidade) {
      query += ' and cidade like ?';
      countQuery += ' and cidade like ?';
      params.push(`%${filters.cidade}%`);
      countParams.push(`%${filters.cidade}%`);
    }

    if (filters.estado) {
      query += ' and estado = ?';
      countQuery += ' and estado = ?';
      params.push(filters.estado);
      countParams.push(filters.estado);
    }

    if (filters.tipo) {
      query += ' and tipo_cadastro = ?';
      countQuery += ' and tipo_cadastro = ?';
      params.push(filters.tipo);
      countParams.push(filters.tipo);
    }

    query += ' order by created_at desc limit ? offset ?';
    params.push(parseInt(limit), offset);

    const [users] = await pool.execute(query, params);
    const [[countResult]] = await pool.execute(countQuery, countParams);

    return {
      users,
      total: countResult.total,
      page: parseInt(page),
      totalPages: Math.ceil(countResult.total / limit)
    };
  },

  findById: async (id) => {
    const [rows] = await pool.execute(
      'select * from users where id = ? and ativo = true',
      [id]
    );
    return rows[0];
  },

  getStats: async () => {
    const [[{ totalUsers }]] = await pool.execute(
      'select count(*) as totalUsers from users where ativo = true'
    );

    const [usersByState] = await pool.execute(
      `select estado, count(*) as count 
       from users 
       where ativo = true 
       group by estado 
       order by count DESC`
    );

    const [usersByType] = await pool.execute(
      `select tipo_cadastro as tipo, count(*) as count 
       from users 
       where ativo = true 
       group by tipo_cadastro`
    );

    const [recentRegistrations] = await pool.execute(
      `select date(created_at) as date, count(*) as count 
       from users 
       where ativo = true and created_at >= date_sub(curdate(), interval 30 day)
       group by date(created_at) 
      order by date ASC`
    );

    return {
      totalUsers,
      usersByState,
      usersByType,
      recentRegistrations
    };
  }
};