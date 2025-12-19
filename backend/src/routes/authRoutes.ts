import express from 'express';
import { signup, login, googleLogin, getProfile, changePassword, uploadResume, uploadResumeConfig } from '../controllers/authController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/google', googleLogin);
router.get('/me', protect, getProfile);
router.post('/change-password', protect, changePassword);
router.post('/upload-resume', protect, uploadResumeConfig.single('resume'), uploadResume);

export default router;
