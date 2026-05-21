import { Router } from "express";
import { AIService } from "../services/aiService";
import { z } from "zod";

export function createAIRouter(aiService: AIService) {
  const router = Router();

  const talkSchema = z.object({
    message: z.string().min(1),
    history: z.array(z.any()).optional(),
  });

  const scanSchema = z.object({
    image: z.string().min(1), // Base64 string
  });

  router.post("/talk", async (req, res) => {
    try {
      const { message, history } = talkSchema.parse(req.body);
      const reply = await aiService.talk(message, history);
      res.json({ reply });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  router.post("/scan", async (req, res) => {
    try {
      const { image } = scanSchema.parse(req.body);
      
      // Basic size check for base64 (e.g., 5MB limit)
      if (image.length > 5 * 1024 * 1024 * 1.37) {
        return res.status(413).json({ error: "Image too large (limit 5MB)" });
      }

      const productName = await aiService.scanImage(image);
      
      res.json({ 
        identified: productName,
        matches: [
          { 
            id: 'ai1', 
            name: productName || 'Fresh Produce', 
            weight: '500g', 
            price: 4.50, 
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbao3SiXGFUGRO1RxM1dslrUZPERTYmcMwvPjfaUkSKF1MK7znepiTb2uwPMfX5cgEz8PwWUG6UPMMUSwtcyKB0pta9DExy8l9PLDmg_C9qnlYNpIBF8JuAsRPxV5pzVMwsHoUIzdKm_UkBTWGtn_A2eJ1M-BqXo5b5a2J8GfuLgLp7Vz8EJKEpaGznZ6IO84IsBEry8tyHrNcSdHB1iigAteHqnMiaMFNQsgTnU3cxO99jW10SlMVIqzXPP4aLm6QxDnvtsoQdgM6' 
          }
        ] 
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  return router;
}
