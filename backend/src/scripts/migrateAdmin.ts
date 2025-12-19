
import pool from '../config/db';

const migrateAdmin = async () => {
    try {
        // Add role column if not exists
        await pool.query(`
            DO $$
            BEGIN
                IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='role') THEN
                    ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'user';
                END IF;
            END $$;
        `);

        // Update the specific user (id=1, or harishvenkatesh1225@gmail.com if consistent) to admin
        // For safety, let's update ID 1 if it exists, or insert a default admin if strictly needed.
        // Assuming ID 1 is the dev user.
        await pool.query(`UPDATE users SET role = 'admin' WHERE id = 1;`);

        console.log('Admin migration completed successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error in admin migration:', error);
        process.exit(1);
    }
};

migrateAdmin();
