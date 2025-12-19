
import { Request, Response } from 'express';
import multer from 'multer';
const pdf = require('pdf-parse');
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';

// Configure Multer for PDF uploads
const upload = multer({
    dest: 'uploads/',
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'));
        }
    }
});

export const uploadResume = upload.single('resume');

export const analyzeResume = async (req: Request, res: Response): Promise<void> => {
    try {
        if (!req.file) {
            res.status(400).json({ message: 'No resume file uploaded' });
            return;
        }

        // 1. Extract Text from PDF
        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdf(dataBuffer);
        const resumeText = data.text;

        // Cleanup uploaded file
        fs.unlinkSync(req.file.path);

        // 2. Call Gemini AI
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
            You are an expert ATS (Applicant Tracking System) and Career Coach. 
            Analyze the following resume text and provide a JSON response. 
            Do NOT return markdown formatting, just pure JSON.
            
            Resume Text:
            "${resumeText.substring(0, 10000)}"

            Output Structure (JSON):
            {
                "score": number (0-100),
                "summary": "Brief professional summary of the candidate's profile (max 2 sentences)",
                "strengths": ["List of 3-5 strong points"],
                "weaknesses": ["List of 3-5 areas for improvement"],
                "ats_compatibility": "High/Medium/Low",
                "missing_keywords": ["List of likely missing keywords based on common roles"],
                "suggestions": ["Actionable advice to improve the resume"]
            }
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean markdown code blocks if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const analysis = JSON.parse(jsonStr);

        res.json(analysis);

    } catch (error: any) {
        console.error("Resume analysis failed:", error);
        res.status(500).json({ message: 'Failed to analyze resume', error: error.message });

        // Cleanup if file exists and error occurred before unlink
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
    }
};
