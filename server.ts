import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import authRoutes from "./server/routes/auth";
import { createAIRouter } from "./server/routes/ai";
import { AIService } from "./server/services/aiService";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Basic security and parsing
  app.use(express.json({ limit: "10mb" })); // Increased for image scans, but still limited

  // Initialize Services
  const aiService = new AIService(process.env.GEMINI_API_KEY || "");

  // --- API Routes ---

  // Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "Instora API is online", version: "1.0.1", timestamp: new Date() });
  });

  // Auth Routes
  app.use("/api/auth", authRoutes);

  // AI Routes
  app.use("/api/ai", createAIRouter(aiService));

  // Product Discovery API (Placeholder)
  app.get("/api/products/search", (req, res) => {
    res.json({ products: [] });
  });

  // Order & Checkout (Simplified)
  app.post("/api/orders", (req, res) => {
    const orderId = "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    res.json({
      success: true,
      orderId,
      status: "placed",
      eta: "11 mins"
    });
  });

  // --- Vite / Static Handling ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Instora server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Instora server:", err);
  process.exit(1);
});
