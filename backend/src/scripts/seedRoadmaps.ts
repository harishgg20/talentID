
import axios from 'axios';
import pool from '../config/db';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const ROADMAP_SLUG = 'ai-data-scientist';
const JSON_URL = `https://raw.githubusercontent.com/kamranahmedse/developer-roadmap/master/src/data/roadmaps/${ROADMAP_SLUG}/${ROADMAP_SLUG}.json`;

interface RoadmapNode {
    id: string;
    type: string;
    data: {
        label: string;
        href?: string;
        badge?: string;
    };
    position: { x: number; y: number };
}

interface RoadmapEdge {
    id: string;
    source: string;
    target: string;
}

interface RoadmapData {
    nodes: RoadmapNode[];
    edges: RoadmapEdge[];
}

const seedRoadmaps = async () => {
    try {
        console.log(`Fetching roadmap data from ${JSON_URL}...`);
        const response = await axios.get<RoadmapData>(JSON_URL);
        const { nodes, edges } = response.data;

        console.log(`Fetched ${nodes.length} nodes and ${edges?.length || 0} edges.`);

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

        // 2. Build Graph Helper
        const adjList: Record<string, string[]> = {};
        edges?.forEach(edge => {
            if (!adjList[edge.source]) adjList[edge.source] = [];
            adjList[edge.source].push(edge.target);
        });

        // 3. Identify Top-Level Topics (Modules)
        // Heuristic: 'topic' nodes are likely chapters/modules. 'todo' nodes are sub-topics.
        // We will try to traverse from the 'title' node or find 'topic' nodes.
        const topicNodes = nodes.filter(n => n.type === 'topic').sort((a, b) => a.position.y - b.position.y); // Sort by Y to maintain order

        console.log(`Found ${topicNodes.length} modules (topics).`);

        let moduleOrder = 1;
        for (const topicNode of topicNodes) {
            const moduleRes = await pool.query(`
                INSERT INTO roadmap_modules (roadmap_id, title, order_index)
                VALUES ($1, $2, $3)
                RETURNING id;
            `, [roadmapId, topicNode.data.label, moduleOrder++]);
            const moduleId = moduleRes.rows[0].id;

            // Find children of this topic (using edges)
            // We look for 'todo' nodes connected to this topic
            // Since it's a DAG, we can do a simple BFS/DFS or just check direct children for now.
            // React Flow roadmap edges usually go Parent -> Child

            const childrenIds = adjList[topicNode.id] || [];
            const subItems = nodes.filter(n => childrenIds.includes(n.id));

            // Filter for 'todo' nodes (sub-topics) and 'resourceButton' (direct resources)
            // Sometimes resources are connected to 'todo' nodes.

            let topicOrder = 1;

            // Process 'todo' children (Sub-topics)
            const todoNodes = subItems.filter(n => n.type === 'todo');
            for (const todo of todoNodes) {
                const topicRes = await pool.query(`
                    INSERT INTO roadmap_topics (module_id, title, order_index)
                    VALUES ($1, $2, $3)
                    RETURNING id;
                `, [moduleId, todo.data.label, topicOrder++]);
                const topicId = topicRes.rows[0].id;

                // Check for resources attached to this 'todo'
                const resourceIds = adjList[todo.id] || [];
                const resources = nodes.filter(n => resourceIds.includes(n.id) && n.type === 'resourceButton');

                for (const res of resources) {
                    await pool.query(`
                        INSERT INTO roadmap_resources (roadmap_id, module_id, topic_id, title, type, url, provider)
                        VALUES ($1, $2, $3, $4, $5, $6, $7)
                    `, [
                        roadmapId,
                        moduleId,
                        topicId,
                        res.data.label,
                        res.data.badge || 'Resource',
                        res.data.href,
                        'External' // We could parse 'Coursera', 'Google' from label/url
                    ]);
                }
            }

            // Process directly attached resources (if any)
            const methods = subItems.filter(n => n.type === 'resourceButton');
            for (const res of methods) {
                await pool.query(`
                    INSERT INTO roadmap_resources (roadmap_id, module_id, title, type, url, provider)
                    VALUES ($1, $2, $3, $4, $5, $6)
                `, [
                    roadmapId,
                    moduleId,
                    res.data.label,
                    res.data.badge || 'Resource',
                    res.data.href,
                    'External'
                ]);
            }
        }

        console.log('✅ Roadmap seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedRoadmaps();
