
import express from 'express';
import { getHobbies, addHobby, deleteHobby } from '../controllers/hobbyController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getHobbies);
router.post('/', protect, addHobby);
router.delete('/:id', protect, deleteHobby);

export default router;
