import { Cloud, Users, TrendingUp, AlertTriangle, MapPin, MessageCircle } from "lucide-react";
import { RealMap } from "@/components/map/real-map";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const { data: weather } = useQuery({
    queryKey: ["/api/weather"],
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to your Dashboard</h1>
          <p className="text-muted-foreground">Real-time waterlogging monitoring and route planning at your fingertips</p>
        </div>

        {/* Live Status Bar */}
        <div className="bg-card border border-border rounded-lg p-4 mb-8">
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center space-x-2">
              <StatusIndicator status="safe" />
              <span className="font-medium" data-testid="text-safe-routes">
                {stats?.safeRoutes || 0} Safe Routes
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <StatusIndicator status="moderate" />
              <span className="font-medium" data-testid="text-moderate-warnings">
                {stats?.moderateWarnings || 0} Moderate Warnings
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <StatusIndicator status="severe" />
              <span className="font-medium" data-testid="text-severe-alerts">
                {stats?.severeAlerts || 0} Severe Alerts
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
              <span data-testid="text-last-updated">
                Updated {stats?.lastUpdated ? new Date(stats.lastUpdated).toLocaleTimeString() : 'recently'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link href="/reports">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" data-testid="card-reports">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">View Reports</h3>
                    <p className="text-sm text-muted-foreground">Latest waterlogging reports</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/emergency">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" data-testid="card-emergency">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-destructive text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Emergency Services</h3>
                    <p className="text-sm text-muted-foreground">Quick access to help</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/chat">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" data-testid="card-chat">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <MessageCircle className="text-accent text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI Assistant</h3>
                    <p className="text-sm text-muted-foreground">Get route guidance</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Interactive Map Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Live Map</h2>
              <p className="text-muted-foreground">Real-time waterlogging conditions with routing</p>
            </div>
            <Link href="/map">
              <Button variant="outline" data-testid="button-fullscreen-map">
                <MapPin className="mr-2 h-4 w-4" />
                Full Screen Map
              </Button>
            </Link>
          </div>
          <RealMap />
        </div>

        {/* Weather Widget */}
        {weather && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <Cloud className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground" data-testid="text-weather-condition">
                      {weather.weatherCondition}
                    </h3>
                    <p className="text-muted-foreground" data-testid="text-weather-location">
                      {weather.location}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-foreground" data-testid="text-temperature">
                    {weather.temperature}°C
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <div data-testid="text-humidity">Humidity: {weather.humidity}%</div>
                    <div data-testid="text-rainfall">Rainfall: {weather.rainfall}mm/hr</div>
                    {weather.windSpeed && (
                      <div data-testid="text-windspeed">Wind: {weather.windSpeed} km/h</div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}