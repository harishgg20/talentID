
import express from 'express';
import { getDashboardStats, getAllUsers, deleteUser } from '../controllers/adminController';
import { protect, adminOnly } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/users', protect, adminOnly, getAllUsers);
router.delete('/users/:id', protect, adminOnly, deleteUser);

export default router;
