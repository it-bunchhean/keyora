import "dotenv/config";
import app from "./app";
import { connectDatabase } from "./config/database";
import appConfig from "./config/app.config";

const startServer = async (): Promise<void> => {
    try {
        await connectDatabase();

        app.listen(appConfig.port, appConfig.host, () => {
            console.log(`Server running on http://${appConfig.host}:${appConfig.port}`)
        });
    } catch (error) {
        console.log("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
