import initDb from './models/initDb';

initDb().then(() => {
    console.log("Migration complete. Exiting...");
    process.exit(0);
});
