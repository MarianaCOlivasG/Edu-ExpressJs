import { registerJobs } from "./application/jobs";
import { envs } from "./config/envs";
import { MySQLDatabase } from "./data/mysql";
import { AppRoutes } from "./presentation/routes";
import { Server } from "./presentation/server";
import './infrastructure/jobs';


const serverInstance = new Server({
    host: envs.HOST,
    port: envs.PORT,
    routes: AppRoutes.routes
});

(async () => {

    try {
        await MySQLDatabase.connect({
            host: envs.DB_HOST,
            port: envs.DB_PORT,
            username: envs.DB_USERNAME,
            password: envs.DB_PASSWORD ?? '',
            database: envs.DB_NAME,
        });

        // Inciar Jobs (BullMQ)
        await registerJobs();

        // Inciar server
        await serverInstance.start();

    } catch (error) {
        console.error("Failed to connect to the database:", error);
        process.exit(1);
    }

})();
