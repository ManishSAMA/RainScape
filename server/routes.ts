import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertWaterloggingReportSchema,
  insertChatMessageSchema,
  loginSchema,
  signupSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      const user = await storage.validateUser(validatedData.email, validatedData.password);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
      
      // Remove password from response
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to login" });
      }
    }
  });

  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = signupSchema.parse(req.body);
      
      // Check if user already exists
      const existingUserByEmail = await storage.getUserByEmail(validatedData.email);
      if (existingUserByEmail) {
        return res.status(400).json({ error: "Email already exists" });
      }
      
      const existingUserByUsername = await storage.getUserByUsername(validatedData.username);
      if (existingUserByUsername) {
        return res.status(400).json({ error: "Username already exists" });
      }
      
      // Create user
      const { confirmPassword, ...userData } = validatedData;
      const user = await storage.createUser(userData);
      
      // Remove password from response
      const { password, ...userWithoutPassword } = user;
      res.status(201).json({ user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create user" });
      }
    }
  });
  // Get all waterlogging reports
  app.get("/api/reports", async (req, res) => {
    try {
      const reports = await storage.getWaterloggingReports();
      res.json(reports);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reports" });
    }
  });

  // Create new waterlogging report
  app.post("/api/reports", async (req, res) => {
    try {
      const validatedData = insertWaterloggingReportSchema.parse(req.body);
      const report = await storage.createWaterloggingReport(validatedData);
      res.status(201).json(report);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create report" });
      }
    }
  });

  // Update waterlogging report (for upvotes, verification, etc.)
  app.patch("/api/reports/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const report = await storage.updateWaterloggingReport(id, updates);
      
      if (!report) {
        return res.status(404).json({ error: "Report not found" });
      }
      
      res.json(report);
    } catch (error) {
      res.status(500).json({ error: "Failed to update report" });
    }
  });

  // Get current weather data
  app.get("/api/weather", async (req, res) => {
    try {
      const weather = await storage.getCurrentWeatherData();
      if (!weather) {
        return res.status(404).json({ error: "No weather data available" });
      }
      res.json(weather);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Get emergency contacts
  app.get("/api/emergency-contacts", async (req, res) => {
    try {
      const contacts = await storage.getEmergencyContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch emergency contacts" });
    }
  });

  // Chat endpoint for AI assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const validatedData = insertChatMessageSchema.parse(req.body);
      
      // Create the message
      const message = await storage.createChatMessage(validatedData);
      
      // Generate AI response (simple rule-based for demo)
      let response = "I'm here to help you with waterlogging information and route planning.";
      
      const userMessage = validatedData.message.toLowerCase();
      
      if (userMessage.includes("route") || userMessage.includes("directions")) {
        response = "I recommend taking the route via Golf Course Road. It's currently clear with no waterlogging reports. Estimated travel time: 18 minutes. Would you like me to send you turn-by-turn directions?";
      } else if (userMessage.includes("weather") || userMessage.includes("rain")) {
        response = "Current weather in Gurgaon: Heavy rain with 45mm/hr rainfall. Temperature is 28°C with 85% humidity. Please exercise caution while traveling.";
      } else if (userMessage.includes("emergency") || userMessage.includes("help")) {
        response = "For emergencies, you can call: 112 (Emergency Helpline), 108 (Ambulance), 101 (Fire Department), or 1033 (Traffic Control). Do you need immediate assistance?";
      } else if (userMessage.includes("report") || userMessage.includes("waterlog")) {
        response = "You can report waterlogging by clicking the 'Report Waterlogging' button on our map. Please include location details, severity level, and a photo if possible. Your reports help keep the community safe!";
      }
      
      // Update message with response
      const updatedMessage = await storage.createChatMessage({
        ...validatedData,
        response
      });
      
      res.json(updatedMessage);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid message format", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to process chat message" });
      }
    }
  });

  // Get chat history
  app.get("/api/chat", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chat messages" });
    }
  });

  // Get statistics for dashboard
  app.get("/api/stats", async (req, res) => {
    try {
      const reports = await storage.getWaterloggingReports();
      
      const safeRoutes = reports.filter(r => r.severity === "safe").length;
      const moderateWarnings = reports.filter(r => r.severity === "moderate").length;
      const severeAlerts = reports.filter(r => r.severity === "severe").length;
      
      const stats = {
        safeRoutes,
        moderateWarnings,
        severeAlerts,
        lastUpdated: new Date().toISOString(),
        activeUsers: Math.floor(Math.random() * 3000) + 2000, // Simulated
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
