
import express from 'express';
import { getSkills, addSkill, updateSkill, deleteSkill } from '../controllers/skillController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getSkills);
router.post('/', protect, addSkill);
router.put('/:id', protect, updateSkill);
router.delete('/:id', protect, deleteSkill);

export default router;
