
import express from 'express';
import { uploadResume, analyzeResume } from '../controllers/resumeController';
import { generateCoverLetter } from '../controllers/coverLetterController';
import { analyzeJob } from '../controllers/atsController';
import { generateColdMail } from '../controllers/coldMailController';

const router = express.Router();

router.post('/resume/analyze', uploadResume, analyzeResume);
router.post('/cover-letter/generate', generateCoverLetter);
router.post('/ats-hack/analyze', analyzeJob);
router.post('/cold-mail/generate', generateColdMail);

export default router;
