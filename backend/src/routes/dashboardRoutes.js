import express from 'express';
import * as dashboardController from '../controllers/dashboardController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/stats', dashboardController.getDashboardStats);
router.get('/users', dashboardController.getUserList);
router.put('/users/:userId/role', dashboardController.updateUserRole);

export default router;
