import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Crosshair, Cloud } from "lucide-react";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { useQuery } from "@tanstack/react-query";

interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  weatherCondition: string;
  windSpeed?: number;
}

interface InteractiveMapProps {
  weather?: WeatherData;
}

export function InteractiveMap({ weather }: InteractiveMapProps) {
  const { data: reports } = useQuery({
    queryKey: ["/api/reports"],
  });

  return (
    <Card className="overflow-hidden shadow-lg">
      <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-blue-100 to-blue-200" data-testid="map-container">
        {/* Weather Widget */}
        {weather && (
          <div className="absolute top-4 left-4 bg-card rounded-lg p-4 shadow-lg" data-testid="weather-widget">
            <div className="flex items-center space-x-3 mb-2">
              <Cloud className="text-primary text-lg" />
              <div>
                <div className="font-semibold" data-testid="text-weather-condition">{weather.weatherCondition}</div>
                <div className="text-sm text-muted-foreground" data-testid="text-weather-location">{weather.location}</div>
              </div>
            </div>
            <div className="text-2xl font-bold" data-testid="text-temperature">{weather.temperature}°C</div>
            <div className="text-sm text-muted-foreground" data-testid="text-rainfall">Rainfall: {weather.rainfall}mm/hr</div>
          </div>
        )}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2" data-testid="map-controls">
          <Button size="icon" variant="secondary" data-testid="button-zoom-in">
            <Plus className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" data-testid="button-zoom-out">
            <Minus className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" data-testid="button-center-map">
            <Crosshair className="h-4 w-4" />
          </Button>
        </div>

        {/* Waterlogging Markers */}
        <div className="absolute top-1/4 left-1/3" data-testid="marker-severe">
          <div className="relative">
            <StatusIndicator status="severe" size="lg" className="animate-pulse cursor-pointer" />
            <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-destructive/20 animate-ping" />
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2" data-testid="marker-moderate">
          <div className="relative">
            <StatusIndicator status="moderate" size="lg" className="animate-pulse cursor-pointer" />
            <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-yellow-500/20 animate-ping" />
          </div>
        </div>
        <div className="absolute top-2/3 left-1/4" data-testid="marker-safe">
          <div className="relative">
            <StatusIndicator status="safe" size="lg" className="cursor-pointer" />
          </div>
        </div>
        
        {/* Route Suggestion */}
        <div className="absolute bottom-4 left-4 right-4" data-testid="route-suggestion">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">Suggested Route</h3>
                <span className="text-sm text-muted-foreground">15 mins</span>
              </div>
              <div className="flex items-center space-x-2">
                <StatusIndicator status="safe" size="sm" />
                <span className="text-sm">Via MG Road - Clear path, no waterlogging detected</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Map Legend */}
      <div className="bg-card p-4 border-t border-border" data-testid="map-legend">
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center space-x-2">
            <StatusIndicator status="safe" size="sm" />
            <span>Safe (No waterlogging)</span>
          </div>
          <div className="flex items-center space-x-2">
            <StatusIndicator status="moderate" size="sm" />
            <span>Moderate (Passable with caution)</span>
          </div>
          <div className="flex items-center space-x-2">
            <StatusIndicator status="severe" size="sm" />
            <span>Severe (Avoid this route)</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
