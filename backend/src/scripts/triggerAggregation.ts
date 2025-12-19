import { fetchExternalContent } from '../services/contentAggregator';

const run = async () => {
    await fetchExternalContent();
    process.exit(0);
};

run();
