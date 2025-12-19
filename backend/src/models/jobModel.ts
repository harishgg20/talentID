import pool from '../config/db';

export interface Job {
    id?: number;
    title: string;
    company: string;
    location: string;
    salary?: string;
    job_type?: string;
    source_url: string;
    is_verified: boolean;
    verification_status: 'PENDING' | 'VERIFIED' | 'REJECTED';
    last_checked_at?: Date;
    created_at?: Date;
}

export const createJob = async (job: Job): Promise<Job> => {
    const { title, company, location, salary, job_type, source_url, is_verified, verification_status } = job;
    const result = await pool.query(
        `INSERT INTO jobs (title, company, location, salary, job_type, source_url, is_verified, verification_status, last_checked_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
         RETURNING *`,
        [title, company, location, salary, job_type, source_url, is_verified, verification_status]
    );
    return result.rows[0];
};

export const findJobByUrl = async (url: string): Promise<Job | null> => {
    const result = await pool.query('SELECT * FROM jobs WHERE source_url = $1', [url]);
    return result.rows[0] || null;
};

export const getAllVerifiedJobs = async (filters: { type?: string; company?: string; location?: string; search?: string; page?: number; limit?: number } = {}): Promise<{ jobs: Job[]; total: number }> => {
    let query = 'SELECT * FROM jobs WHERE is_verified = TRUE';
    let countQuery = 'SELECT COUNT(*) FROM jobs WHERE is_verified = TRUE';
    const params: (string | number)[] = [];

    if (filters.type) {
        params.push(filters.type);
        query += ` AND job_type = $${params.length}`;
        countQuery += ` AND job_type = $${params.length}`;
    }

    if (filters.location) {
        params.push(`%${filters.location}%`);
        query += ` AND location ILIKE $${params.length}`;
        countQuery += ` AND location ILIKE $${params.length}`;
    }

    if (filters.search) {
        params.push(`%${filters.search}%`);
        query += ` AND (title ILIKE $${params.length} OR company ILIKE $${params.length})`;
        countQuery += ` AND (title ILIKE $${params.length} OR company ILIKE $${params.length})`;
    }

    query += ' ORDER BY created_at DESC';

    // Pagination logic
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const offset = (page - 1) * limit;

    query += ` LIMIT ${limit} OFFSET ${offset}`;

    const result = await pool.query(query, params);
    const countResult = await pool.query(countQuery, params);

    return {
        jobs: result.rows,
        total: parseInt(countResult.rows[0].count, 10)
    };
};

export const isDomainTrusted = async (domain: string): Promise<boolean> => {
    const result = await pool.query('SELECT * FROM verified_domains WHERE domain = $1 AND is_trusted = TRUE', [domain]);
    return result.rows.length > 0;
};

export const getJobById = async (id: string | number): Promise<Job | null> => {
    const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
    return result.rows[0] || null;
};

export const deleteJob = async (id: string | number): Promise<void> => {
    await pool.query('DELETE FROM jobs WHERE id = $1', [id]);
};
