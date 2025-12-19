
import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const generateCoverLetter = async (req: Request, res: Response): Promise<void> => {
    try {
        const { jobTitle, companyName, description, tone } = req.body;

        if (!jobTitle || !companyName) {
            res.status(400).json({ message: 'Job Title and Company Name are required' });
            return;
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
            You are an expert career coach and professional writer.
            Write a ${tone || 'Professional'} cover letter for the position of "${jobTitle}" at "${companyName}".
            
            Job Description (if provided):
            "${description || 'No specific description provided. Focus on general best practices for this role.'}"

            Instructions:
            - The letter should be engaging, concise, and professional.
            - Use standard business letter formatting (Subject line, Salutation, Body, Closing).
            - Do NOT include placeholders like "[Your Name]" or "[Your Address]" in the header. Start directly with "Date: [Current Date]" or the content.
            - Focus on why the candidate is a great fit.
            - Output ONLY the body of the letter.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ coverLetter: text });

    } catch (error: any) {
        console.error("Cover Letter generation failed:", error);
        res.status(500).json({ message: 'Failed to generate cover letter', error: error.message });
    }
};
