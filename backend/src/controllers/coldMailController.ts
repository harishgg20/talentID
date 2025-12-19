
import { Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const generateColdMail = async (req: Request, res: Response): Promise<void> => {
    try {
        const { recipientName, recipientRole, companyName, senderName, senderRole, purpose, context, callToAction } = req.body;

        if (!recipientName || !companyName || !purpose) {
            res.status(400).json({ message: 'Recipient Name, Company, and Purpose are required' });
            return;
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
            You are an expert copywriter and career coach specializing in high-conversion cold outreach.
            Write a personalized cold email.

            **Recipient Details:**
            - Name: ${recipientName}
            - Role: ${recipientRole || 'Hiring Manager'}
            - Company: ${companyName}

            **Sender Details:**
            - Name: ${senderName}
            - Role: ${senderRole || 'Candidate'}

            **Goal:**
            - Purpose: ${purpose} (e.g., Job Application, Networking, Sales, Advice)
            - Relevant Context/Background: "${context || 'Not specified'}"
            - Call to Action: "${callToAction || 'A brief 15-minute call'}"

            **Instructions:**
            - Subject Line: Catchy, professional, and under 60 characters.
            - Body: Concise (under 150 words), personalized, value-driven, and polite.
            - Tone: Professional but conversational.
            - Output Format: JSON object with "subject" and "body" keys. Do NOT output Markdown.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean markdown if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const emailData = JSON.parse(jsonStr);

        res.json(emailData);

    } catch (error: any) {
        console.error("Cold Mail generation failed:", error);
        res.status(500).json({ message: 'Failed to generate cold mail', error: error.message });
    }
};
