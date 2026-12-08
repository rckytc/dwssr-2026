import express from 'express';
import { showDashboard, showCreateForm } from './projects.controller.js';

const router = express.Router();

// GET '/projects'
router.get('/', showDashboard);

// GET '/projects/create'
router.get('/create', showCreateForm);

export default router;