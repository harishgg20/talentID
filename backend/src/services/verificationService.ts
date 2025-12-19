import axios from 'axios';
import { URL } from 'url';
import { isDomainTrusted } from '../models/jobModel';

export const verifyUrl = async (url: string): Promise<{ isVerified: boolean; status: 'PENDING' | 'VERIFIED' | 'REJECTED' }> => {
    try {
        const parsedUrl = new URL(url);

        // 1. Domain Blocklist Check (Aggregators)
        const blocklist = ['naukri.com', 'indeed.com', 'linkedin.com', 'glassdoor.com', 'foundit.in'];
        if (blocklist.some(domain => parsedUrl.hostname.includes(domain))) {
            return { isVerified: false, status: 'REJECTED' };
        }

        // 2. Trusted Domain Check (Database)
        // We strip 'www.' to check the root domain, but exact match is better for verified_domains table
        // For simplicity, we check if the hostname ends with a trusted domain
        // In a real app, we might need more complex logic
        // For now, we rely on the exact domain check from DB or if it contains gov.in

        if (parsedUrl.hostname.endsWith('gov.in') || parsedUrl.hostname.endsWith('nic.in')) {
            return { isVerified: true, status: 'VERIFIED' };
        }

        const isTrusted = await isDomainTrusted(parsedUrl.hostname.replace('www.', ''));

        if (!isTrusted) {
            return { isVerified: false, status: 'PENDING' }; // Needs manual review or adding to trusted list
        }

        // 3. Live Status Check (Ping)
        try {
            const response = await axios.head(url, { timeout: 5000 });
            if (response.status === 200) {
                return { isVerified: true, status: 'VERIFIED' };
            }
        } catch (error) {
            console.error(`Ping failed for ${url}`);
            return { isVerified: false, status: 'REJECTED' }; // Link is dead
        }

        return { isVerified: true, status: 'VERIFIED' };

    } catch (error) {
        return { isVerified: false, status: 'REJECTED' }; // Invalid URL
    }
};
