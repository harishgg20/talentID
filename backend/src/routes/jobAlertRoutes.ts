
import express from 'express';
import { getJobAlerts, addJobAlert, deleteJobAlert } from '../controllers/jobAlertController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getJobAlerts);
router.post('/', protect, addJobAlert);
router.delete('/:id', protect, deleteJobAlert);

export default router;
