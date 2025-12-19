import { fetchLeetCodeProblems } from '../services/dsaAggregator';

const run = async () => {
    await fetchLeetCodeProblems();
    process.exit(0);
};

run();
