
import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const analyzeJob = async (req: Request, res: Response): Promise<void> => {
    try {
        const { jobTitle, companyName, location, jobDescription, requirements } = req.body;

        if (!jobDescription) {
            res.status(400).json({ message: 'Job Description is required' });
            return;
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
            You are an expert ATS (Applicant Tracking System) optimizer and Career Coach.
            Analyze the following Job Posting to help a candidate optimize their resume.
            
            Role: ${jobTitle} at ${companyName} (${location})
            
            Job Description:
            "${jobDescription}"
            
            Requirements:
            "${requirements || ''}"

            Task:
            Identify the most critical keywords, skills, and formatting requirements for this specific role.
            
            Return a JSON object with this structure:
            {
                "power_keywords": ["List 5-10 high-impact keywords found in the JD"],
                "hard_skills": ["List technical skills required"],
                "soft_skills": ["List soft skills emphasized"],
                "formatting_tips": ["3 specific tips for this ATS type or company style"],
                "missing_skills_check": ["List of likely missing skills based on the role title but not explicitly in JD (inference)"]
            }
            Do NOT return markdown. Return pure JSON.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean markdown if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const analysis = JSON.parse(jsonStr);

        res.json(analysis);

    } catch (error: any) {
        console.error("ATS Analysis failed:", error);
        res.status(500).json({ message: 'Failed to analyze job description', error: error.message });
    }
};
