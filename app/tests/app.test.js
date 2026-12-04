const request = require("supertest");
const { createApp } = require("../src/app");

describe("DevOps Final Project API", () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  test("GET / returns project name", async () => {
    const response = await request(app)
      .get("/")
      .expect(200);

    expect(response.text).toBe("DevOps Final Project");
  });

  test("GET /health returns status ok", async () => {
    const response = await request(app)
      .get("/health")
      .expect(200);

    expect(response.body).toEqual({ status: "ok" });
  });

  test("GET /metrics exposes Prometheus metrics", async () => {
    // Создаём запрос, чтобы счётчик получил значение.
    await request(app).get("/").expect(200);

    const response = await request(app)
      .get("/metrics")
      .expect(200);

    expect(response.text).toContain("http_requests_total");

    expect(response.text).toContain(
      "process_resident_memory_bytes"
    );
  });
});
