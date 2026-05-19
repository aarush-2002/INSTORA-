import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

  // --- API Routes ---

  // Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "Instora API is online", timestamp: new Date() });
  });

  // Auth Flow (Placeholder for OTP logic)
  app.post("/api/auth/request-otp", (req, res) => {
    const { phone } = req.body;
    // Logic for SMS OTP would go here (MSG91/SNS)
    console.log(`OTP requested for ${phone}. Sending demo OTP: 123456`);
    res.json({ 
      success: true, 
      message: "OTP sent to " + phone,
      demoOtp: "123456" // Providing this for the demo flow
    });
  });

  app.post("/api/auth/verify-otp", (req, res) => {
    const { phone, otp } = req.body;
    // Logic for verification and JWT issuance
    res.json({ success: true, token: "mock-jwt-token" });
  });

  // Product Discovery API
  app.get("/api/products/search", (req, res) => {
    const { query } = req.query;
    // Fuzzy search placeholder (Postgres/Typesense)
    res.json({ products: [] });
  });

  // AI Workflow - Talk & Find (Chat)
  app.post("/api/ai/talk", async (req, res) => {
    const { message, history } = req.body;
    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "You are Instora's AI Shopping Assistant. Help users find groceries. If they describe a recipe or ingredient, suggest specific products from a typical Indian grocery catalog (like Soya Chunks, Paneer, Basmati Rice, etc). Keep responses concise and friendly."
      });
      
      const chat = model.startChat({
        history: history || [],
      });

      const result = await chat.sendMessage(message);
      const response = await result.response;
      res.json({ reply: response.text() });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // AI Workflow - Scan & Search (Vision AI)
  app.post("/api/ai/scan", async (req, res) => {
    const { image } = req.body; // Expecting base64 image
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = "Identify the specific grocery product or ingredient in this image. Return just the name of the product in 3 words or less.";
      
      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            data: image.includes(",") ? image.split(',')[1] : image,
            mimeType: "image/jpeg"
          }
        }
      ]);
      
      const response = await result.response;
      const productName = response.text().trim();
      
      // Mock catalog matching
      res.json({ 
        identified: productName,
        matches: [
          { id: 'ai1', name: productName || 'Fresh Produce', weight: '500g', price: 4.50, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbao3SiXGFUGRO1RxM1dslrUZPERTYmcMwvPjfaUkSKF1MK7znepiTb2uwPMfX5cgEz8PwWUG6UPMMUSwtcyKB0pta9DExy8l9PLDmg_C9qnlYNpIBF8JuAsRPxV5pzVMwsHoUIzdKm_UkBTWGtn_A2eJ1M-BqXo5b5a2J8GfuLgLp7Vz8EJKEpaGznZ6IO84IsBEry8tyHrNcSdHB1iigAteHqnMiaMFNQsgTnU3cxO99jW10SlMVIqzXPP4aLm6QxDnvtsoQdgM6' }
        ] 
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // --- Order & Checkout ---

  app.post("/api/orders", (req, res) => {
    const { items, addressId, total, paymentMethod } = req.body;
    
    // Simulate order processing logic
    const orderId = "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    res.json({
      success: true,
      orderId,
      status: "placed",
      eta: "11 mins",
      trackingUrl: `/track/${orderId}`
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
});
