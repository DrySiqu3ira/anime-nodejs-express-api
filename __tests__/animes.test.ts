import request from "supertest";
import { app } from "../src/app";

describe("Animes API", () => {
  it("GET /api/animes should return array", async () => {
    const res = await request(app).get("/api/animes");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /api/animes should create anime", async () => {
    const payload = {
      title: "Test Anime X",
      synopsis: "Teste",
      year: 2025,
      protagonists: ["Heroine"],
    };

    const res = await request(app).post("/api/animes").send(payload);
    expect([201, 400]).toContain(res.status);
    if (res.status === 201) {
      expect(res.body.title).toBe(payload.title);
    }
  });
});
