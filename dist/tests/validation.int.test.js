import request from "supertest";
import { app } from "../src/app.js";
import { signAccessToken } from "../src/utils/tokens.js";
function authToken() {
    return signAccessToken({ sub: "clx0000000000000000000000", role: "USER" });
}
describe("Validation", () => {
    it("rejects invalid project id in params", async () => {
        const token = authToken();
        const res = await request(app)
            .get("/projects/not-a-cuid")
            .set("Authorization", `Bearer ${token}`)
            .expect(400);
        expect(res.body.message).toBe("Validation error");
    });
    it("rejects invalid task id in params", async () => {
        const token = authToken();
        const res = await request(app)
            .get("/tasks/not-a-cuid")
            .set("Authorization", `Bearer ${token}`)
            .expect(400);
        expect(res.body.message).toBe("Validation error");
    });
});
