import { cms } from "./cms/router.js";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";

export function createApp({ origin, ping }) {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }));
  app.use(cors({ origin: [origin, "http://127.0.0.1:3000", "http://localhost:3000"] }));
  app.use("/api/v1/cms", (req, res, next) => {
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.get("host")) ||
        !["http://localhost:3000", "http://127.0.0.1:3000"].includes(req.get("origin")) ||
        (req.method !== "GET" && !req.is("application/json"))) return res.sendStatus(403);
    res.set("Cache-Control", "no-store");
    next();
  });
  app.use(rateLimit({
    windowMs: 60000, limit: 120, standardHeaders: true, legacyHeaders: false,
    message: { error: "Too many requests" },
  }));
  app.use(express.json({ limit: "256kb" }));
  const api = express.Router();
  api.get("/health", (req, res) => {
    res.set("Cache-Control", "no-store").json({ status: "ok" });
  });
  api.get("/ready", async (req, res) => {
    res.set("Cache-Control", "no-store");
    try {
      await ping();
      res.json({ status: "ready" });
    } catch {
      res.status(503).json({ status: "unavailable" });
    }
  });
  api.use("/cms", cms);
  app.use("/api/v1", api);
  app.use((req, res) => res.status(404).json({ error: "Route not found" }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    res.status(status).json({ error: status === 500 ? "Internal server error" : "Invalid request" });
  });
  return app;
}
