import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { createUser, findUserByEmail, findUserByGoogleId, findUserById } from '../models/userModel';
import pool from '../config/db';
import { z, ZodError } from 'zod';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Configure Multer for Resume Upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = 'uploads/resumes/';
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

export const uploadResumeConfig = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed!'));
        }
    }
});

const generateToken = (id: number) => {
    return jwt.sign({ id }, process.env.JWT_SECRET as string, { expiresIn: '30d' });
};

// Validation Schemas
const signupSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export const signup = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = signupSchema.parse(req.body);

        const userExists = await findUserByEmail(email);
        if (userExists) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await createUser({ name, email, password: hashedPassword });

        if (user) {
            res.status(201).json({
                token: generateToken(user.id!),
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    avatar: user.avatar
                }
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ errors: (error as any).errors });
            return;
        }
        res.status(500).json({ message: error.message });
    }
};

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req: Request, res: Response): Promise<void> => {
    try {
        const { token } = req.body;
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const { name, email, picture, sub: googleId } = ticket.getPayload()!;

        let user = await findUserByGoogleId(googleId);

        if (!user) {
            if (email) {
                user = await findUserByEmail(email);
            }

            if (user) {
                // Existing user - could link google_id here if we wanted
            } else {
                user = await createUser({
                    name: name!,
                    email: email!,
                    google_id: googleId,
                    avatar: picture,
                    password: '', // No password for Google users
                });
            }
        }

        if (user) {
            res.json({
                token: generateToken(user.id!),
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    avatar: user.avatar
                }
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = loginSchema.parse(req.body);

        const user = await findUserByEmail(email);

        if (user && (await bcrypt.compare(password, user.password!))) {
            res.json({
                token: generateToken(user.id!),
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    avatar: user.avatar
                }
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ errors: (error as any).errors });
            return;
        }
        res.status(500).json({ message: error.message });
    }
};

interface AuthRequest extends Request {
    user?: any;
}

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user || !req.user.id) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        const user = await findUserById(req.user.id);

        if (user) {
            // Get application stats
            const statsResult = await pool.query(
                'SELECT COUNT(*) as count FROM user_applications WHERE user_id = $1',
                [user.id]
            );
            const jobsApplied = parseInt(statsResult.rows[0].count) || 0;

            // Get saved jobs stats
            const savedResult = await pool.query(
                'SELECT COUNT(*) as count FROM saved_jobs WHERE user_id = $1',
                [user.id]
            );
            const jobsSaved = parseInt(savedResult.rows[0].count) || 0;

            res.json({
                id: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                resume_url: user.resume_url, // Return resume URL
                resume_name: user.resume_name,
                joined_at: new Date(), // Mock joined date
                jobs_applied: jobsApplied,
                jobs_saved: jobsSaved
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const changePassword = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user || !req.user.id) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        const { currentPassword, newPassword } = req.body;

        const user = await findUserById(req.user.id);

        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }

        // If user has no password (e.g. Google auth only), they might set one, but usually they should have one if they are changing it. 
        // For this flow, we assume they must verify current password if it exists.
        // If user logged in via Google and has no password, this flow might be tricky. 
        // Simplification: Check current password matches.

        if (user.password) {
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                res.status(400).json({ message: 'Current password is incorrect' });
                return;
            }
        } else {
            // If no password set (Google only), maybe require them to set one without current password?
            // For safety, let's assume they can't use this endpoint if they don't have a password, 
            // or valid currentPassword is ignored if null? 
            // Design decision: If no password (google user), they can't "change" it via this form easily without "setting" it.
            // But UI shows "Current Password". User will be stuck. 
            // Let's enforcing Current Password check only if user has a password.
            // If user.password is empty string (from googleLogin), then bcrypt.compare might fail or be weird.
            // However, our `googleLogin` sets password to ''.
            // Let's stick to standard flow: Verify Current Password.

            if (currentPassword !== '') {
                // This is edge case. Let's just say "Incorrect password" if they try to change it and it doesn't match generic logic.
                // But wait, if they signed up with Google, they don't know their password. they should probably use "Reset Password" flow (forgot password).
                // This "Change Password" is for users who know their password.
                // So, strict check.
                res.status(400).json({ message: 'You signed in with Google. Please create a password via "Forgot Password" or settings.' });
                return;
            }
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        await pool.query('UPDATE users SET password = $1 WHERE id = $2', [hashedPassword, user.id]);

        res.json({ message: 'Password updated successfully' });

    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const uploadResume = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.file) {
            res.status(400).json({ message: 'No file uploaded' });
            return;
        }

        if (!req.user || !req.user.id) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }

        const userId = req.user.id;
        // In production, we'd upload to S3/Cloudinary. For now, local path.
        // The file is already saved by multer. We just record the path.
        const resumeUrl = `/uploads/resumes/${req.file.filename}`;
        const resumeName = req.file.originalname;

        await pool.query('UPDATE users SET resume_url = $1, resume_name = $2 WHERE id = $3', [resumeUrl, resumeName, userId]);

        res.json({
            message: 'Resume uploaded successfully',
            resume_url: resumeUrl,
            resume_name: resumeName
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
