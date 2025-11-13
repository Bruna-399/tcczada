import express from 'express';
import { body } from 'express-validator';
import {
  createUser,
  getUsers,
  getStats,
  getUserById
} from '../controllers/userController.js';

const router = express.Router();

const userValidation = [
  body('nome').notEmpty().withMessage('Nome é obrigatório'),
  body('email').isEmail().withMessage('Email inválido'),
  body('telefone').notEmpty().withMessage('Telefone é obrigatório'),
  body('cidade').notEmpty().withMessage('Cidade é obrigatória'),
  body('estado').notEmpty().withMessage('Estado é obrigatório')
];

router.post('/users', userValidation, createUser);
router.get('/users', getUsers);
router.get('/users/stats', getStats);
router.get('/users/:id', getUserById);

export default router;