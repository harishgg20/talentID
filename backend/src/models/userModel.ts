import pool from '../config/db';

export interface User {
    id?: number;
    name: string;
    email: string;
    password?: string;
    google_id?: string;
    avatar?: string;
    role?: string;
}

export const createUser = async (user: User) => {
    const { name, email, password, google_id, avatar } = user;
    const result = await pool.query(
        'INSERT INTO users (name, email, password, google_id, avatar) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [name, email, password, google_id, avatar]
    );
    return result.rows[0];
};

export const findUserByEmail = async (email: string) => {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
};

export const findUserById = async (id: number) => {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
};

export const findUserByGoogleId = async (google_id: string) => {
    const result = await pool.query('SELECT * FROM users WHERE google_id = $1', [google_id]);
    return result.rows[0];
};
