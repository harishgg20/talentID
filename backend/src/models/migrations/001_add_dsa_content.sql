-- Migration: Add content and video fields to dsa_problems

ALTER TABLE dsa_problems
ADD COLUMN IF NOT EXISTS content TEXT,
ADD COLUMN IF NOT EXISTS examples JSONB, -- Storing examples as JSON array
ADD COLUMN IF NOT EXISTS video_id VARCHAR(50),
ADD COLUMN IF NOT EXISTS last_fetched_at TIMESTAMP;

-- Create an index on last_fetched_at for efficient daily fetching query
CREATE INDEX IF NOT EXISTS idx_dsa_problems_last_fetched ON dsa_problems(last_fetched_at);
