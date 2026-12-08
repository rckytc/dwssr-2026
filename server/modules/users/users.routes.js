import express from 'express';
import { getUsers, login, logout, register } from './users.controller.js';

const router = express.Router();

// GET '/users/login'
router.get('/login', login);

// GET '/users/logout'
router.get('/logout', logout);

// GET '/users/register'
router.get('/register', register);

// GET '/users'
router.get('/', getUsers);

export default router;