import { 
  type User, 
  type InsertUser,
  type WaterloggingReport,
  type InsertWaterloggingReport,
  type WeatherData,
  type InsertWeatherData,
  type EmergencyContact,
  type InsertEmergencyContact,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  validateUser(email: string, password: string): Promise<User | undefined>;
  
  // Waterlogging report methods
  getWaterloggingReports(): Promise<WaterloggingReport[]>;
  getWaterloggingReport(id: string): Promise<WaterloggingReport | undefined>;
  createWaterloggingReport(report: InsertWaterloggingReport): Promise<WaterloggingReport>;
  updateWaterloggingReport(id: string, updates: Partial<WaterloggingReport>): Promise<WaterloggingReport | undefined>;
  
  // Weather data methods
  getCurrentWeatherData(): Promise<WeatherData | undefined>;
  createWeatherData(weather: InsertWeatherData): Promise<WeatherData>;
  
  // Emergency contact methods
  getEmergencyContacts(): Promise<EmergencyContact[]>;
  createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact>;
  
  // Chat message methods
  getChatMessages(): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private waterloggingReports: Map<string, WaterloggingReport>;
  private weatherData: Map<string, WeatherData>;
  private emergencyContacts: Map<string, EmergencyContact>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.waterloggingReports = new Map();
    this.weatherData = new Map();
    this.emergencyContacts = new Map();
    this.chatMessages = new Map();
    
    // Initialize with some default data
    this.initializeDefaultData();
  }

  private async initializeDefaultData() {
    // Add demo user
    await this.createUser({
      username: "demo",
      email: "demo@rainscape.com",
      password: "demo123",
      firstName: "Demo",
      lastName: "User",
    });

    // Add default emergency contacts
    const emergencyContacts = [
      { name: "Emergency Helpline", phone: "112", category: "emergency", description: "National Emergency Number" },
      { name: "Traffic Control", phone: "1033", category: "traffic", description: "Traffic Police Control Room" },
      { name: "Ambulance Service", phone: "108", category: "ambulance", description: "Emergency Medical Services" },
      { name: "Fire Department", phone: "101", category: "fire", description: "Fire and Rescue Services" },
    ];

    for (const contact of emergencyContacts) {
      await this.createEmergencyContact(contact);
    }

    // Add default weather data
    await this.createWeatherData({
      location: "Gurgaon",
      temperature: 28,
      humidity: 85,
      rainfall: 45,
      weatherCondition: "Heavy Rain",
      windSpeed: 15,
    });

    // Add some default waterlogging reports
    const reports = [
      {
        location: "Sector 28, Gurgaon",
        latitude: 28.4595,
        longitude: 77.0266,
        severity: "severe",
        description: "Heavy waterlogging near metro station. Road completely blocked for vehicles.",
        reporterId: null,
        photoUrl: null,
      },
      {
        location: "MG Road, Sector 14",
        latitude: 28.4731,
        longitude: 77.0176,
        severity: "moderate",
        description: "Knee-deep water near traffic signal. Vehicles moving slowly but passable.",
        reporterId: null,
        photoUrl: null,
      },
      {
        location: "NH-8, Mile 32",
        latitude: 28.4089,
        longitude: 76.9938,
        severity: "safe",
        description: "Water has been drained. Road is now clear for all vehicles. Traffic resumed normally.",
        reporterId: null,
        photoUrl: null,
      },
    ];

    for (const report of reports) {
      const createdReport = await this.createWaterloggingReport(report);
      if (createdReport.severity === "safe") {
        await this.updateWaterloggingReport(createdReport.id, { 
          isVerified: true, 
          upvotes: 25, 
          views: 67 
        });
      } else if (createdReport.severity === "moderate") {
        await this.updateWaterloggingReport(createdReport.id, { 
          isVerified: true, 
          upvotes: 8, 
          views: 23 
        });
      } else {
        await this.updateWaterloggingReport(createdReport.id, { 
          isVerified: true, 
          upvotes: 12, 
          views: 45 
        });
      }
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const now = new Date();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, user);
    return user;
  }

  async validateUser(email: string, password: string): Promise<User | undefined> {
    const user = await this.getUserByEmail(email);
    if (user && user.password === password) {
      return user;
    }
    return undefined;
  }

  async getWaterloggingReports(): Promise<WaterloggingReport[]> {
    return Array.from(this.waterloggingReports.values())
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getWaterloggingReport(id: string): Promise<WaterloggingReport | undefined> {
    return this.waterloggingReports.get(id);
  }

  async createWaterloggingReport(insertReport: InsertWaterloggingReport): Promise<WaterloggingReport> {
    const id = randomUUID();
    const now = new Date();
    const report: WaterloggingReport = { 
      ...insertReport, 
      id,
      isVerified: false,
      upvotes: 0,
      views: 0,
      createdAt: now,
      updatedAt: now,
    };
    this.waterloggingReports.set(id, report);
    return report;
  }

  async updateWaterloggingReport(id: string, updates: Partial<WaterloggingReport>): Promise<WaterloggingReport | undefined> {
    const report = this.waterloggingReports.get(id);
    if (!report) return undefined;
    
    const updatedReport = { ...report, ...updates, updatedAt: new Date() };
    this.waterloggingReports.set(id, updatedReport);
    return updatedReport;
  }

  async getCurrentWeatherData(): Promise<WeatherData | undefined> {
    const weatherEntries = Array.from(this.weatherData.values());
    return weatherEntries.sort((a, b) => 
      new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime()
    )[0];
  }

  async createWeatherData(insertWeather: InsertWeatherData): Promise<WeatherData> {
    const id = randomUUID();
    const weather: WeatherData = { 
      ...insertWeather, 
      id,
      timestamp: new Date(),
    };
    this.weatherData.set(id, weather);
    return weather;
  }

  async getEmergencyContacts(): Promise<EmergencyContact[]> {
    return Array.from(this.emergencyContacts.values())
      .filter(contact => contact.isActive);
  }

  async createEmergencyContact(insertContact: InsertEmergencyContact): Promise<EmergencyContact> {
    const id = randomUUID();
    const contact: EmergencyContact = { 
      ...insertContact, 
      id,
      isActive: true,
    };
    this.emergencyContacts.set(id, contact);
    return contact;
  }

  async getChatMessages(): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .sort((a, b) => new Date(a.timestamp!).getTime() - new Date(b.timestamp!).getTime());
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = { 
      ...insertMessage, 
      id,
      timestamp: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
