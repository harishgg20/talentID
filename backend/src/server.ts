import app from './app';

const PORT = process.env.PORT || 5000;

import initDb from './models/initDb';
import { initScheduler } from './scheduler/jobScheduler';

initDb().then(() => {
    initScheduler();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
