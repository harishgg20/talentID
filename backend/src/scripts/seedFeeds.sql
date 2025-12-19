
INSERT INTO feed_sources (name, url, type) VALUES
('Google Developers', 'https://feeds.feedburner.com/GoogleDevelopersBlog', 'RSS'),
('AWS News', 'https://aws.amazon.com/about-aws/whats-new/recent/feed/', 'RSS'),
('Microsoft Azure', 'https://azure.com/blog/feed/', 'RSS'),
('Y Combinator', 'https://blog.ycombinator.com/feed/', 'RSS'),
('Stack Overflow', 'https://stackoverflow.blog/feed/', 'RSS'),
('Netflix Tech', 'https://netflixtechblog.com/feed', 'RSS'),
('Uber Engineering', 'https://eng.uber.com/feed/', 'RSS'),
('Meta Engineering', 'https://engineering.fb.com/feed/', 'RSS'),
('Github Blog', 'https://github.blog/feed/', 'RSS')
ON CONFLICT (url) DO NOTHING;
