import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const searchSchema = z.object({
  category: z.string().optional(),
  featured: z.string().optional(),
  search: z.string().optional(),
  location: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all offers with optional filters
  app.get("/api/offers", async (req, res) => {
    try {
      const filters = searchSchema.parse(req.query);
      const processedFilters = {
        ...filters,
        featured: filters.featured === "true" ? true : filters.featured === "false" ? false : undefined,
      };
      
      const offers = await storage.getOffers(processedFilters);
      res.json(offers);
    } catch (error) {
      res.status(400).json({ message: "Invalid query parameters" });
    }
  });

  // Get single offer by ID
  app.get("/api/offers/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const offer = await storage.getOffer(id);
      
      if (!offer) {
        return res.status(404).json({ message: "Offer not found" });
      }
      
      res.json(offer);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get featured offers for homepage
  app.get("/api/offers/featured", async (req, res) => {
    try {
      const offers = await storage.getOffers({ featured: true });
      res.json(offers);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
