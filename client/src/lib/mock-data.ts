export const mockReports = [
  {
    id: "1",
    location: "Sector 28, Gurgaon",
    latitude: 28.4595,
    longitude: 77.0266,
    severity: "severe",
    description: "Heavy waterlogging near metro station. Road completely blocked for vehicles.",
    reporterId: null,
    photoUrl: null,
    isVerified: true,
    upvotes: 12,
    views: 45,
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 minutes ago
    updatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    location: "MG Road, Sector 14",
    latitude: 28.4731,
    longitude: 77.0176,
    severity: "moderate",
    description: "Knee-deep water near traffic signal. Vehicles moving slowly but passable.",
    reporterId: "user-123",
    photoUrl: null,
    isVerified: true,
    upvotes: 8,
    views: 23,
    createdAt: new Date(Date.now() - 32 * 60 * 1000).toISOString(), // 32 minutes ago
    updatedAt: new Date(Date.now() - 32 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    location: "NH-8, Mile 32",
    latitude: 28.4089,
    longitude: 76.9938,
    severity: "safe",
    description: "Water has been drained. Road is now clear for all vehicles. Traffic resumed normally.",
    reporterId: "emergency-services",
    photoUrl: null,
    isVerified: true,
    upvotes: 25,
    views: 67,
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1 hour ago
    updatedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
];

export const mockWeatherData = {
  id: "weather-1",
  location: "Gurgaon",
  temperature: 28,
  humidity: 85,
  rainfall: 45,
  weatherCondition: "Heavy Rain",
  windSpeed: 15,
  timestamp: new Date().toISOString(),
};

export const mockEmergencyContacts = [
  {
    id: "emergency-1",
    name: "Emergency Helpline",
    phone: "112",
    category: "emergency",
    description: "National Emergency Number",
    isActive: true,
  },
  {
    id: "emergency-2",
    name: "Traffic Control",
    phone: "1033",
    category: "traffic",
    description: "Traffic Police Control Room",
    isActive: true,
  },
  {
    id: "emergency-3",
    name: "Ambulance Service",
    phone: "108",
    category: "ambulance",
    description: "Emergency Medical Services",
    isActive: true,
  },
  {
    id: "emergency-4",
    name: "Fire Department",
    phone: "101",
    category: "fire",
    description: "Fire and Rescue Services",
    isActive: true,
  },
];
