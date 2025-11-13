import { User } from '../models/user.js';
import { validationResult } from 'express-validator';

export const createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const existingUser = await User.findByEmail(req.body.email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email já cadastrado'
      });
    }

    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Cadastro realizado com sucesso!',
      data: user
    });
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    res.status(500).json({
      success: false,
      message: 'Erro no servidor',
      error: error.message
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, cidade, estado, tipo } = req.query;
    
    const filters = {};
    if (cidade) filters.cidade = cidade;
    if (estado) filters.estado = estado;
    if (tipo) filters.tipo = tipo;

    const result = await User.findAll(parseInt(page), parseInt(limit), filters);

    res.json({
      success: true,
      data: result.users,
      pagination: {
        current: result.page,
        total: result.totalPages,
        totalUsers: result.total
      }
    });
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar usuários',
      error: error.message
    });
  }
};

export const getStats = async (req, res) => {
  try {
    const stats = await User.getStats();
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar estatísticas',
      error: error.message
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar usuário',
      error: error.message
    });
  }
};