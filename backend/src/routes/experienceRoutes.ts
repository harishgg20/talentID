
import express from 'express';
import { getExperience, addExperience, updateExperience, deleteExperience } from '../controllers/experienceController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getExperience);
router.post('/', protect, addExperience);
router.put('/:id', protect, updateExperience);
router.delete('/:id', protect, deleteExperience);

export default router;
