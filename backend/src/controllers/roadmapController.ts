
import { Request, Response } from 'express';
import pool from '../config/db';
import axios from 'axios';

// Get all roadmaps
export const getRoadmaps = async (req: Request, res: Response): Promise<void> => {
    try {
        const result = await pool.query('SELECT * FROM roadmaps ORDER BY title');
        res.json(result.rows);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Get single roadmap details
export const getRoadmapBySlug = async (req: Request, res: Response): Promise<void> => {
    try {
        const { slug } = req.params;
        const roadmapRes = await pool.query('SELECT * FROM roadmaps WHERE slug = $1', [slug]);

        if (roadmapRes.rows.length === 0) {
            res.status(404).json({ message: 'Roadmap not found' });
            return;
        }

        const roadmap = roadmapRes.rows[0];

        // Fetch modules
        const modulesRes = await pool.query('SELECT * FROM roadmap_modules WHERE roadmap_id = $1 ORDER BY order_index', [roadmap.id]);
        const modules = modulesRes.rows;

        // Fetch topics and resources for each module
        const resultModules = await Promise.all(modules.map(async (mod) => {
            const topicsRes = await pool.query('SELECT * FROM roadmap_topics WHERE module_id = $1 ORDER BY order_index', [mod.id]);
            const topics = topicsRes.rows;

            const resourcesRes = await pool.query('SELECT * FROM roadmap_resources WHERE module_id = $1', [mod.id]);
            const resources = resourcesRes.rows;

            return { ...mod, topics, resources };
        }));

        res.json({ ...roadmap, modules: resultModules });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// Seed roadmap from JSON (Temporary)
export const seedRoadmaps = async (req: Request, res: Response): Promise<void> => {
    try {
        const ROADMAP_SLUG = 'ai-data-scientist';
        const JSON_URL = `https://raw.githubusercontent.com/kamranahmedse/developer-roadmap/master/src/data/roadmaps/${ROADMAP_SLUG}/${ROADMAP_SLUG}.json`;

        console.log(`Fetching roadmap data from ${JSON_URL}...`);
        const response = await axios.get(JSON_URL);
        const { nodes, edges } = response.data;

        // 1. Create Roadmap
        const roadmapRes = await pool.query(`
            INSERT INTO roadmaps (title, slug, description, role_summary)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
            RETURNING id;
        `, [
            'AI & Data Scientist',
            'data-scientist',
            'Step-by-step guide to becoming an AI and Data Scientist',
            'Data Scientists extract actionable insights from data by using programming, statistics, and machine learning.'
        ]);
        const roadmapId = roadmapRes.rows[0].id;

        // Clear existing data to prevent duplicates during re-seed
        await pool.query('DELETE FROM roadmap_modules WHERE roadmap_id = $1', [roadmapId]);

        // 2. Build Graph Helper
        const adjList: Record<string, string[]> = {};
        if (edges) {
            edges.forEach((edge: any) => {
                if (!adjList[edge.source]) adjList[edge.source] = [];
                adjList[edge.source].push(edge.target);
            });
        }

        // 3. Identify Modules (Topics)
        const topicNodes = nodes.filter((n: any) => n.type === 'topic').sort((a: any, b: any) => a.position.y - b.position.y);

        let moduleOrder = 1;
        for (const topicNode of topicNodes) {
            const moduleRes = await pool.query(`
                INSERT INTO roadmap_modules (roadmap_id, title, order_index)
                VALUES ($1, $2, $3)
                RETURNING id;
            `, [roadmapId, topicNode.data.label, moduleOrder++]);
            const moduleId = moduleRes.rows[0].id;

            const childrenIds = adjList[topicNode.id] || [];
            const subItems = nodes.filter((n: any) => childrenIds.includes(n.id));

            let topicOrder = 1;
            const todoNodes = subItems.filter((n: any) => n.type === 'todo');
            for (const todo of todoNodes) {
                const topicRes = await pool.query(`
                    INSERT INTO roadmap_topics (module_id, title, order_index)
                    VALUES ($1, $2, $3)
                    RETURNING id;
                `, [moduleId, todo.data.label, topicOrder++]);
                const topicId = topicRes.rows[0].id;

                const resourceIds = adjList[todo.id] || [];
                const resources = nodes.filter((n: any) => resourceIds.includes(n.id) && n.type === 'resourceButton');

                for (const r of resources) {
                    await pool.query(`
                        INSERT INTO roadmap_resources (roadmap_id, module_id, topic_id, title, type, url, provider)
                        VALUES ($1, $2, $3, $4, $5, $6, $7)
                    `, [
                        roadmapId,
                        moduleId,
                        topicId,
                        r.data.label,
                        r.data.badge || 'Resource',
                        r.data.href,
                        'External'
                    ]);
                }
            }
        }

        res.json({ message: 'Roadmap seeded successfully', nodes: nodes.length });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
