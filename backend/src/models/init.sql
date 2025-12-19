CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255),
  google_id VARCHAR(255),
  avatar VARCHAR(255),
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS verified_domains (
    id SERIAL PRIMARY KEY,
    domain VARCHAR(255) UNIQUE NOT NULL,
    is_trusted BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    salary VARCHAR(255),
    job_type VARCHAR(50), 
    source_url TEXT UNIQUE NOT NULL,
    apply_link TEXT, -- Direct link to application portal
    description TEXT, -- Full job description
    tags TEXT[], -- Searchable tags
    is_verified BOOLEAN DEFAULT FALSE,
    verification_status VARCHAR(50) DEFAULT 'PENDING',
    last_checked_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS company_targets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    careers_url VARCHAR(500) UNIQUE NOT NULL,
    last_scraped_at TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial trusted domains
INSERT INTO verified_domains (domain) VALUES 
('google.com'),
('careers.google.com'),
('microsoft.com'),
('careers.microsoft.com'),
('amazon.jobs'),
('drdo.gov.in'),
('ncs.gov.in'),
('apple.com'),
('meta.com'),
('netflix.com'),
('isro.gov.in'),
('upsc.gov.in'),
('ssc.nic.in'),
('ibps.in'),
('rbi.org.in'),
('indianrailways.gov.in')
ON CONFLICT (domain) DO NOTHING;

-- Seed initial target companies for AI Scraper
INSERT INTO company_targets (name, careers_url) VALUES
('Google', 'https://careers.google.com/jobs/results/'),
('Microsoft', 'https://careers.microsoft.com/us/en/search-results'),
('Amazon', 'https://www.amazon.jobs/en/search?base_query=&loc_query='),
('Netflix', 'https://jobs.netflix.com/search'),
('Meta', 'https://www.metacareers.com/jobs')
ON CONFLICT (careers_url) DO NOTHING;

CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT,
    image_url VARCHAR(255),
    source_url VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(50),
    tags TEXT[],
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feed_sources (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    url VARCHAR(255) NOT NULL,
    type VARCHAR(20) DEFAULT 'RSS',
    last_fetched_at TIMESTAMP
);

INSERT INTO feed_sources (name, url, type) VALUES
('TechCrunch', 'https://techcrunch.com/feed/', 'RSS'),
('Dev.to', 'https://dev.to/feed', 'RSS')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS dsa_problems (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    tags TEXT[],
    companies TEXT[],
    platform VARCHAR(50) NOT NULL,
    url VARCHAR(500) NOT NULL,
    acceptance_rate FLOAT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dsa_sheets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    author VARCHAR(100) DEFAULT 'TalentID',
    type VARCHAR(50) DEFAULT 'Official', -- Official, Public, Community
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dsa_sheet_problems (
    sheet_id UUID REFERENCES dsa_sheets(id) ON DELETE CASCADE,
    problem_slug VARCHAR(255) REFERENCES dsa_problems(slug) ON DELETE CASCADE,
    order_index INT,
    PRIMARY KEY (sheet_id, problem_slug)
);

CREATE TABLE IF NOT EXISTS user_dsa_progress (
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    problem_slug VARCHAR(255) REFERENCES dsa_problems(slug) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'TODO', -- COMPLETED, ATTEMPTED, TODO
    notes TEXT,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, problem_slug)
);

CREATE TABLE IF NOT EXISTS user_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    job_id INT REFERENCES jobs(id) ON DELETE SET NULL, -- Nullable for external jobs
    company_name VARCHAR(255) NOT NULL,
    job_title VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'Applied', -- Applied, Interview, Assessment, Offer, Rejected, Saved, Withdrawn
    location VARCHAR(255),
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    source VARCHAR(50) DEFAULT 'TalentID',
    external_link TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS user_projects (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    tags TEXT[],
    start_date DATE,
    end_date DATE,
    link VARCHAR(255),
    github_link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_education (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    institution VARCHAR(255) NOT NULL,
    degree VARCHAR(255),
    field_of_study VARCHAR(255),
    education_type VARCHAR(100),
    board VARCHAR(100),
    start_date DATE,
    end_date DATE,
    score VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_experience (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    job_title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    employment_type VARCHAR(100),
    location VARCHAR(255),
    start_date DATE,
    end_date DATE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_certifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    issue_date DATE,
    expiry_date DATE,
    credential_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_skills (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL,
    skills TEXT[] NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_hobbies (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS saved_jobs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    job_title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    salary VARCHAR(100),
    job_link VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS job_alerts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    keywords VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    frequency VARCHAR(50) DEFAULT 'daily',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ALTER TABLE users ADD COLUMN IF NOT EXISTS resume_url VARCHAR(500);
-- ALTER TABLE users ADD COLUMN IF NOT EXISTS resume_name VARCHAR(255);

CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'system', -- system, job_alert, application_update
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resume_reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    resume_name VARCHAR(255),
    ats_score INTEGER,
    feedback TEXT, -- JSON string or text
    missing_keywords TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Roadmap Tables
CREATE TABLE IF NOT EXISTS roadmaps (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    role_summary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS roadmap_modules (
    id SERIAL PRIMARY KEY,
    roadmap_id INTEGER REFERENCES roadmaps(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS roadmap_topics (
    id SERIAL PRIMARY KEY,
    module_id INTEGER REFERENCES roadmap_modules(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE -- This might need to be user-specific later in a separate table
);

CREATE TABLE IF NOT EXISTS roadmap_resources (
    id SERIAL PRIMARY KEY,
    topic_id INTEGER REFERENCES roadmap_topics(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50), -- video, article, course
    url VARCHAR(500) NOT NULL
);
