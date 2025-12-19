
import express from 'express';
import { getCertifications, addCertification, updateCertification, deleteCertification } from '../controllers/certificationController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, getCertifications);
router.post('/', protect, addCertification);
router.put('/:id', protect, updateCertification);
router.delete('/:id', protect, deleteCertification);

export default router;
