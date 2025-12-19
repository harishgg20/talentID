import { getAllProblems } from '../models/dsaModel';

const test = async () => {
    try {
        console.log('Fetching problems...');
        const result = await getAllProblems('All', undefined, undefined, 1, 0);

        if (result.problems.length > 0) {
            const p = result.problems[0];
            console.log('First Problem Title:', p.title);
            console.log('Companies Field Type:', typeof p.companies);
            console.log('Companies Value:', JSON.stringify(p.companies, null, 2));
            console.log('Is Array?', Array.isArray(p.companies));
        } else {
            console.log('No problems found.');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
};

test();
