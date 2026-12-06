import "dotenv/config";

const port = Number(process.env.APP_PORT ?? process.env.PORT ?? 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("APP_PORT must be a valid port number");
}

const appConfig = {
    host: process.env.APP_HOST ?? "0.0.0.0",
    port,
};

export default appConfig;
