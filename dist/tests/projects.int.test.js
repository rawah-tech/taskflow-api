import request from "supertest";
import { app } from "../src/app.js";
import { prisma } from "../src/config/prisma.js";
let dbAvailable = false;
beforeAll(async () => {
    try {
        await prisma.$queryRaw `SELECT 1`;
        dbAvailable = true;
    }
    catch {
        dbAvailable = false;
    }
});
afterAll(async () => {
    await prisma.$disconnect();
});
async function registerAndLogin() {
    const email = `p${Date.now()}@test.com`;
    const password = "Password123!";
    await request(app).post("/auth/register").send({ email, password }).expect(201);
    const login = await request(app).post("/auth/login").send({ email, password }).expect(200);
    return login.body.accessToken;
}
describe("Projects", () => {
    it("create and list projects", async () => {
        if (!dbAvailable) {
            console.warn("Skipping project integration test because PostgreSQL is not reachable.");
            return;
        }
        const token = await registerAndLogin();
        await request(app)
            .post("/projects")
            .set("Authorization", `Bearer ${token}`)
            .send({ name: "My Project", description: "desc" })
            .expect(201);
        const list = await request(app)
            .get("/projects?page=1&limit=10")
            .set("Authorization", `Bearer ${token}`)
            .expect(200);
        expect(Array.isArray(list.body.items)).toBe(true);
        expect(list.body.total).toBeGreaterThanOrEqual(1);
    });
});
