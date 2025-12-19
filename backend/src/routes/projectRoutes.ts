
import express from 'express';
import { getProjects, addProject, updateProject, deleteProject } from '../controllers/projectController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getProjects);
router.post('/', protect, addProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

export default router;
