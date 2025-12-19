
import pool from '../config/db';

const TOP_100_COMPANIES = [
    // --- TECH GIANTS (GLOBAL) ---
    { name: 'Google', url: 'https://careers.google.com/jobs/results/' },
    { name: 'Microsoft', url: 'https://careers.microsoft.com/us/en/search-results' },
    { name: 'Amazon', url: 'https://www.amazon.jobs/en/search?base_query=&loc_query=' },
    { name: 'Apple', url: 'https://www.apple.com/careers/us/' },
    { name: 'Meta', url: 'https://www.metacareers.com/jobs' },
    { name: 'Netflix', url: 'https://jobs.netflix.com/search' },
    { name: 'Tesla', url: 'https://www.tesla.com/careers/search' },
    { name: 'NVIDIA', url: 'https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite' },
    { name: 'Adobe', url: 'https://careers.adobe.com/us/en/search-results' },
    { name: 'Salesforce', url: 'https://careers.salesforce.com/en/jobs/' },
    { name: 'Oracle', url: 'https://careers.oracle.com/jobs/#en/sites/jobsearch' },
    { name: 'Intel', url: 'https://jobs.intel.com/en/search-jobs' },
    { name: 'IBM', url: 'https://www.ibm.com/careers/search' },
    { name: 'Cisco', url: 'https://jobs.cisco.com/jobs/SearchJobs' },
    { name: 'Uber', url: 'https://www.uber.com/us/en/careers/list/' },
    { name: 'Airbnb', url: 'https://careers.airbnb.com/positions/' },
    { name: 'Spotify', url: 'https://www.lifeatspotify.com/jobs' },
    { name: 'Twitter (X)', url: 'https://careers.twitter.com/en.html' },
    { name: 'LinkedIn', url: 'https://careers.linkedin.com/' },

    // --- INDIA IT & TECH KINGS ---
    { name: 'TCS', url: 'https://ibegin.tcs.com/iBegin/' },
    { name: 'Infosys', url: 'https://career.infosys.com/joblist' },
    { name: 'Wipro', url: 'https://careers.wipro.com/careers-home/' },
    { name: 'HCLTech', url: 'https://www.hcltech.com/careers/Careers-in-india' },
    { name: 'Tech Mahindra', url: 'https://careers.techmahindra.com/' },
    { name: 'LTIMindtree', url: 'https://www.ltimindtree.com/careers/' },
    { name: 'Persistent Systems', url: 'https://www.persistent.com/careers/' },
    { name: 'Zoho', url: 'https://www.zoho.com/careers/' },
    { name: 'Freshworks', url: 'https://www.freshworks.com/company/careers/' },
    { name: 'Flipkart', url: 'https://www.flipkartcareers.com/#!/joblist' },
    { name: 'Myntra', url: 'https://careers.myntra.com/' },
    { name: 'Paytm', url: 'https://paytm.com/careers' },
    { name: 'Zomato', url: 'https://www.zomato.com/careers' },
    { name: 'Swiggy', url: 'https://careers.swiggy.com/' },
    { name: 'Ola', url: 'https://ola.com/careers' },
    { name: 'PhonePe', url: 'https://www.phonepe.com/careers/' },
    { name: 'Razorpay', url: 'https://razorpay.com/jobs/' },
    { name: 'Cred', url: 'https://careers.cred.club/' },
    { name: 'Zerodha', url: 'https://zerodha.com/careers' },
    { name: 'Groww', url: 'https://groww.in/careers' },

    // --- GLOBAL FINANCE & CONSULTING ---
    { name: 'JPMorgan Chase', url: 'https://careers.jpmorgan.com/global/en/home' },
    { name: 'Goldman Sachs', url: 'https://www.goldmansachs.com/careers/' },
    { name: 'Morgan Stanley', url: 'https://www.morganstanley.com/careers' },
    { name: 'BlackRock', url: 'https://careers.blackrock.com/' },
    { name: 'American Express', url: 'https://aexp.eightfold.ai/careers' },
    { name: 'Visa', url: 'https://www.visa.co.in/careers.html' },
    { name: 'Mastercard', url: 'https://careers.mastercard.com/us/en' },
    { name: 'Deloitte', url: 'https://www2.deloitte.com/ui/en/careers/job-search.html' },
    { name: 'Accenture', url: 'https://www.accenture.com/in-en/careers' },
    { name: 'Capgemini', url: 'https://www.capgemini.com/in-en/careers/' },
    { name: 'KPMG', url: 'https://kpmg.com/xx/en/home/careers.html' },
    { name: 'PwC', url: 'https://www.pwc.com/gx/en/careers.html' },

    // --- AUTOMOTIVE & ENGINEERING ---
    { name: 'Tata Motors', url: 'https://www.tatamotors.com/careers/' },
    { name: 'Mahindra & Mahindra', url: 'https://www.mahindra.com/careers' },
    { name: 'Maruti Suzuki', url: 'https://www.marutisuzuki.com/corporate/careers' },
    { name: 'Bajaj Auto', url: 'https://www.bajajauto.com/about-us/careers' },
    { name: 'Mercedes-Benz R&D India', url: 'https://mbrdi.co.in/careers/' },
    { name: 'Bosch India', url: 'https://c.smartrecruiters.com/sr-company-attachments-prod/58661625e4b0c704f4340d2b/08c3d387-9b2f-48d6-8488-6616053f3e9e?r=https://www.bosch.in/careers/' },

    // --- INDIA CONGLOMERATES ---
    { name: 'Reliance Industries', url: 'https://www.ril.com/careers' },
    { name: 'Adani Group', url: 'https://www.adani.com/careers' },
    { name: 'Larsen & Toubro', url: 'https://www.larsentoubro.com/corporate/careers/' },
    { name: 'ITC', url: 'https://www.itcportal.com/careers/' },

    // --- PHARMA & HEALTHCARE ---
    { name: 'Sun Pharma', url: 'https://sunpharma.com/careers/' },
    { name: 'Dr. Reddys', url: 'https://careers.drreddys.com/' },
    { name: 'Cipla', url: 'https://www.cipla.com/careers' },
    { name: 'Apollo Hospitals', url: 'https://www.apollohospitals.com/careers/' }
];

const seedCompanies = async () => {
    console.log(`🌱 Seeding ${TOP_100_COMPANIES.length} Top 100 Companies...`);

    try {
        for (const company of TOP_100_COMPANIES) {
            await pool.query(`
                INSERT INTO company_targets (name, careers_url, is_active)
                VALUES ($1, $2, TRUE)
                ON CONFLICT (careers_url) DO UPDATE SET 
                    name = EXCLUDED.name,
                    is_active = TRUE;
            `, [company.name, company.url]);
            process.stdout.write('.');
        }
        console.log('\n✅ Top 100 Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedCompanies();
