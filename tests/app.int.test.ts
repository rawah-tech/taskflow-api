import request from "supertest";
import { app } from "../src/app.js";

describe("App", () => {
  it("returns the health status", async () => {
    const response = await request(app).get("/health").expect("Content-Type", /json/).expect(200);

    expect(response.body).toEqual({ status: "ok" });
  });

  it("returns JSON for an unknown route", async () => {
    const response = await request(app)
      .get("/route-that-does-not-exist")
      .expect("Content-Type", /json/)
      .expect(404);

    expect(response.body).toEqual({ message: "Route not found" });
  });
});
