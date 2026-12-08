import express from 'express';
import { renderHome, about } from './home.controller.js';

const router = express.Router();

// GET '/', '/home', '/index'
router.get(['/', '/home', '/index'], renderHome);

// GET '/about'
router.get('/about', about);

export default router;