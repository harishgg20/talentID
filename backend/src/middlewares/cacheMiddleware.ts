
import apicache from 'apicache';

const cache = apicache.middleware;

// Cache success responses for 5 minutes
export const cacheMiddleware = cache('5 minutes');
