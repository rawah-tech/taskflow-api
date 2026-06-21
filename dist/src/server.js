import { app } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";
const server = app.listen(env.PORT, () => {
    console.log(`API: http://localhost:${env.PORT}`);
    if (env.ENABLE_DOCS) {
        console.log(`Docs: http://localhost:${env.PORT}/docs`);
    }
});
async function shutdown(signal) {
    console.log(`${signal} received, shutting down...`);
    server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
}
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
