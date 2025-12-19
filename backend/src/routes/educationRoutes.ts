
import express from 'express';
import { getEducation, addEducation, updateEducation, deleteEducation } from '../controllers/educationController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getEducation);
router.post('/', protect, addEducation);
router.put('/:id', protect, updateEducation);
router.delete('/:id', protect, deleteEducation);

export default router;
