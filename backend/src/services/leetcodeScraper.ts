import puppeteer from 'puppeteer';

export const scrapeLeetCodeData = async () => {
    console.log('🚀 Launching Headless Browser (Puppeteer) to fetch LeetCode data...');
    const browser = await puppeteer.launch({
        headless: true, // Set to false for debugging
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();

        // Block images/fonts to speed up
        await page.setRequestInterception(true);
        page.on('request', (req) => {
            if (['image', 'stylesheet', 'font'].includes(req.resourceType())) {
                req.abort();
            } else {
                req.continue();
            }
        });

        console.log('🌍 Navigating to LeetCode Problemset...');
        await page.goto('https://leetcode.com/problemset/all/', {
            waitUntil: 'networkidle2',
            timeout: 60000
        });

        console.log('⚡ Executing GraphQL Query inside browser context...');

        // Run the fetch inside the page to use their cookies/tokens
        const result = await page.evaluate(async () => {
            const query = `
                query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
                    problemsetQuestionList: questionList(
                        categorySlug: $categorySlug
                        limit: $limit
                        skip: $skip
                        filters: $filters
                    ) {
                        total: totalNum
                        questions: data {
                            acRate
                            difficulty
                            freqBar
                            frontendQuestionId: questionFrontendId
                            isFavor
                            paidOnly: isPaidOnly
                            status
                            title
                            titleSlug
                            topicTags {
                                name
                                id
                                slug
                            }
                            hasSolution
                            hasVideoSolution
                        }
                    }
                }
            `;

            const variables = {
                categorySlug: "",
                skip: 0,
                limit: 2000, // Try to fetch a large chunk
                filters: {}
            };

            const response = await fetch('https://leetcode.com/graphql', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Referer': 'https://leetcode.com/problemset/all/',
                    'User-Agent': navigator.userAgent // Use the browser's real UA
                },
                body: JSON.stringify({
                    query,
                    variables
                })
            });

            if (!response.ok) {
                throw new Error('Browser fetch failed: ' + response.statusText);
            }

            return await response.json();
        });

        console.log(`✅ Scraper success! retrieved ${(result as any).data?.problemsetQuestionList?.questions?.length || 0} problems.`);
        return (result as any).data?.problemsetQuestionList?.questions || [];

    } catch (error) {
        console.error('❌ Scraper failed:', error);
        return [];
    } finally {
        await browser.close();
    }
};

export const fetchProblemContent = async (slug: string) => {
    console.log(`🚀 Fetching detailed content for: ${slug}`);
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();
        await page.setRequestInterception(true);
        page.on('request', (req) => {
            if (['image', 'stylesheet', 'font'].includes(req.resourceType())) {
                req.abort();
            } else {
                req.continue();
            }
        });

        // Use GraphQL to fetch specific data
        const result = await page.evaluate(async (SLUG) => {
            const query = `
                query questionContent($titleSlug: String!) {
                    question(titleSlug: $titleSlug) {
                        content
                        hints
                        codeSnippets {
                            lang
                            langSlug
                            code
                        }
                        solution {
                            content
                        }
                    }
                }
            `;

            const response = await fetch('https://leetcode.com/graphql', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    query,
                    variables: { titleSlug: SLUG }
                })
            });

            return await response.json();
        }, slug);

        const data = (result as any).data?.question;
        return {
            content: data?.content || "",
            hints: data?.hints || [],
            starterCode: data?.codeSnippets?.find((c: any) => c.langSlug === 'python3' || c.langSlug === 'python')?.code || "",
            solution: data?.solution?.content || ""
        };

    } catch (error) {
        console.error(`❌ Failed to fetch content for ${slug}:`, error);
        return null;
    } finally {
        await browser.close();
    }
};
