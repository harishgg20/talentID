import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import * as fs from 'fs';

dotenv.config();

import helmet from 'helmet';
import morgan from 'morgan';
import hpp from 'hpp';
import compression from 'compression';
const xss = require('xss-clean');
import { apiLimiter } from './middlewares/securityMiddleware';
import { errorHandler } from './middlewares/errorMiddleware';

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(compression());

// Data Sanitization
// app.use(xss());
// app.use(hpp());

// Logging
app.use(morgan('dev'));

// Rate Limiting
app.use('/api/', apiLimiter);

// Routes
import authRoutes from './routes/authRoutes';
app.use('/api/auth', authRoutes);
import jobRoutes from './routes/jobRoutes';
app.use('/api/jobs', jobRoutes);
import articleRoutes from './routes/articleRoutes';
app.use('/api/articles', articleRoutes);
import dsaRoutes from './routes/dsaRoutes';
app.use('/api/dsa', dsaRoutes);
app.use('/api/roadmaps', dsaRoutes);
import toolsRoutes from './routes/toolsRoutes';
app.use('/api/tools', toolsRoutes);
import projectRoutes from './routes/projectRoutes';
app.use('/api/projects', projectRoutes);
import educationRoutes from './routes/educationRoutes';
app.use('/api/education', educationRoutes);
import experienceRoutes from './routes/experienceRoutes';
app.use('/api/experience', experienceRoutes);
import certificationRoutes from './routes/certificationRoutes';
app.use('/api/certifications', certificationRoutes);
import skillRoutes from './routes/skillRoutes';
app.use('/api/skills', skillRoutes);
import hobbyRoutes from './routes/hobbyRoutes';
app.use('/api/hobbies', hobbyRoutes);
import savedJobRoutes from './routes/savedJobRoutes';
app.use('/api/saved-jobs', savedJobRoutes);
import jobAlertRoutes from './routes/jobAlertRoutes';
app.use('/api/job-alerts', jobAlertRoutes);
import adminRoutes from './routes/adminRoutes';
app.use('/api/admin', adminRoutes);

// Base API route
app.get('/api', (req, res) => {
    res.send('TalentID API is operational');
});

// Serve Frontend (Unified API) - DISABLED FOR STABILITY
// Please run frontend via "npm run dev" in frontend directory

/*
const frontendPath = path.resolve(__dirname, '../../frontend/out');
console.log(`Serving frontend from: ${frontendPath}`);
if (fs.existsSync(frontendPath)) {
    app.use(express.static(frontendPath));
} else {
    console.warn(`WARNING: Frontend build not found at ${frontendPath}. Please run "npm run build" in frontend folder.`);
}
app.get('*', (req, res, next) => {
    // Pass API requests through
    if (req.path.startsWith('/api')) {
        return next();
    }
    const indexPath = path.join(frontendPath, 'index.html');
    if (fs.existsSync(indexPath)) {
       res.sendFile(indexPath, (err) => {
            if (err) {
                console.error('Error sending index.html:', err);
                if (!res.headersSent) res.status(500).send('Error loading frontend.');
            }
        });
    } else {
        res.status(404).send('Frontend not built. Run "npm run build" in frontend directory.');
    }
});
*/

app.get('/', (req, res) => {
    res.send('Backend API Running on Port 5000');
});

// Global Error Handler
app.use(errorHandler);

export default app;
