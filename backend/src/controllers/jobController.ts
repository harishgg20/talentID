import { Request, Response } from 'express';
import { createJob, getAllVerifiedJobs, findJobByUrl, getJobById as getJobByIdModel, deleteJob as deleteJobModel } from '../models/jobModel';
import { verifyUrl } from '../services/verificationService';

export const postJob = async (req: Request, res: Response): Promise<void> => {
    try {
        const { title, company, location, salary, job_type, source_url } = req.body;

        // Check if job already exists
        const existingJob = await findJobByUrl(source_url);
        if (existingJob) {
            res.status(400).json({ message: 'Job with this verified URL already exists.' });
            return;
        }

        // Run Verification
        const verificationResult = await verifyUrl(source_url);

        if (verificationResult.status === 'REJECTED') {
            res.status(400).json({
                message: 'Source URL rejected. Must be an official career page or trusted source.',
                details: verificationResult
            });
            return;
        }

        const job = await createJob({
            title,
            company,
            location,
            salary,
            job_type,
            source_url,
            is_verified: verificationResult.isVerified,
            verification_status: verificationResult.status,
        });

        res.status(201).json(job);

    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getJobs = async (req: Request, res: Response): Promise<void> => {
    try {
        const { type, location, search, page, limit } = req.query;
        const filters = {
            type: (type && type !== 'all') ? String(type) : undefined,
            location: (location && location !== 'all') ? String(location) : undefined,
            search: search ? String(search) : undefined,
            page: page ? Number(page) : 1,
            limit: limit ? Number(limit) : 10,
        };
        const { jobs, total } = await getAllVerifiedJobs(filters);

        res.json({
            jobs,
            total,
            page: filters.page,
            totalPages: Math.ceil(total / filters.limit)
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getJobById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const job = await getJobByIdModel(id);
        if (!job) {
            res.status(404).json({ message: 'Job not found' });
            return;
        }
        res.json(job);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteJob = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        await deleteJobModel(id);
        res.json({ message: 'Job deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
