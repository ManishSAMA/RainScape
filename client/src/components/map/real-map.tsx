import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Plus, Minus, Crosshair, Navigation, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

// Fix for default markers in Leaflet with Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface WaterlogReport {
  id: string;
  location: string;
  latitude: number;
  longitude: number;
  severity: "safe" | "moderate" | "severe";
  description?: string;
  upvotes: number;
  views: number;
  createdAt: string;
}

interface RealMapProps {
  center?: [number, number];
  zoom?: number;
  showRouting?: boolean;
}

// Create custom icons for different severity levels
const createSeverityIcon = (severity: string) => {
  const color = severity === "severe" ? "#ef4444" : severity === "moderate" ? "#eab308" : "#22c55e";
  
  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        animation: ${severity === "severe" ? "pulse 2s infinite" : "none"};
      "></div>
    `,
    className: 'custom-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

export function RealMap({ center = [28.4595, 77.0266], zoom = 12, showRouting = true }: RealMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const routingControlRef = useRef<L.Routing.Control | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [destination, setDestination] = useState<[number, number] | null>(null);
  const [isRoutingMode, setIsRoutingMode] = useState(false);

  const { data: reports } = useQuery({
    queryKey: ["/api/reports"],
  });

  const { data: weather } = useQuery({
    queryKey: ["/api/weather"],
  });

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.warn("Could not get user location:", error);
          // Default to Gurgaon center if location access denied
          setUserLocation(center);
        }
      );
    } else {
      setUserLocation(center);
    }
  }, [center]);

  // Initialize routing when user location and destination are set
  useEffect(() => {
    if (!mapRef.current || !userLocation || !destination || !showRouting) return;

    // Remove existing routing control
    if (routingControlRef.current) {
      mapRef.current.removeControl(routingControlRef.current);
    }

    // Create new routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(userLocation[0], userLocation[1]),
        L.latLng(destination[0], destination[1])
      ],
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1',
        profile: 'driving'
      }),
      routeWhileDragging: false,
      addWaypoints: false,
      createMarker: function() { return null; }, // Don't create default markers
      lineOptions: {
        styles: [
          { color: '#3b82f6', weight: 6, opacity: 0.8 }
        ]
      }
    });

    routingControl.addTo(mapRef.current);
    routingControlRef.current = routingControl;

    return () => {
      if (routingControlRef.current && mapRef.current) {
        mapRef.current.removeControl(routingControlRef.current);
      }
    };
  }, [userLocation, destination, showRouting]);

  const handleMapClick = (e: L.LeafletMouseEvent) => {
    if (isRoutingMode) {
      setDestination([e.latlng.lat, e.latlng.lng]);
      setIsRoutingMode(false);
    }
  };

  const handleCenterMap = () => {
    if (mapRef.current && userLocation) {
      mapRef.current.setView(userLocation, 15);
    }
  };

  const handleZoomIn = () => {
    if (mapRef.current) {
      mapRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapRef.current) {
      mapRef.current.zoomOut();
    }
  };

  const startRouting = () => {
    setIsRoutingMode(true);
    setDestination(null);
  };

  const clearRoute = () => {
    setDestination(null);
    setIsRoutingMode(false);
    if (routingControlRef.current && mapRef.current) {
      mapRef.current.removeControl(routingControlRef.current);
      routingControlRef.current = null;
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  return (
    <div className="relative">
      <Card className="overflow-hidden shadow-lg">
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-[1000] flex flex-col space-y-2" data-testid="map-controls">
          <Button size="icon" variant="secondary" onClick={handleZoomIn} data-testid="button-zoom-in">
            <Plus className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" onClick={handleZoomOut} data-testid="button-zoom-out">
            <Minus className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" onClick={handleCenterMap} data-testid="button-center-map">
            <Crosshair className="h-4 w-4" />
          </Button>
          {showRouting && (
            <>
              <Button 
                size="icon" 
                variant={isRoutingMode ? "default" : "secondary"} 
                onClick={startRouting}
                data-testid="button-start-routing"
              >
                <Navigation className="h-4 w-4" />
              </Button>
              {destination && (
                <Button size="icon" variant="outline" onClick={clearRoute} data-testid="button-clear-route">
                  <MapPin className="h-4 w-4" />
                </Button>
              )}
            </>
          )}
        </div>

        {/* Weather Widget */}
        {weather && (
          <div className="absolute top-4 left-4 z-[1000] bg-card rounded-lg p-4 shadow-lg max-w-xs" data-testid="weather-widget">
            <div className="text-sm font-semibold mb-1" data-testid="text-weather-condition">
              {weather.weatherCondition}
            </div>
            <div className="text-xs text-muted-foreground mb-2" data-testid="text-weather-location">
              {weather.location}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold" data-testid="text-temperature">{weather.temperature}°C</span>
              <span className="text-muted-foreground" data-testid="text-rainfall">{weather.rainfall}mm/hr</span>
            </div>
          </div>
        )}

        {/* Routing Instructions */}
        {isRoutingMode && (
          <div className="absolute bottom-20 left-4 right-4 z-[1000]" data-testid="routing-instructions">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="font-semibold mb-2">Routing Mode Active</div>
                  <div className="text-sm text-muted-foreground">
                    Click on the map to set your destination
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: "500px", width: "100%" }}
          ref={mapRef}
          whenCreated={(map) => {
            mapRef.current = map;
            map.on('click', handleMapClick);
          }}
          data-testid="leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* User location marker */}
          {userLocation && (
            <Marker 
              position={userLocation}
              icon={L.divIcon({
                html: `
                  <div style="
                    background-color: #3b82f6;
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    border: 3px solid white;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                  "></div>
                `,
                className: 'user-location-marker',
                iconSize: [16, 16],
                iconAnchor: [8, 8]
              })}
            >
              <Popup>Your Location</Popup>
            </Marker>
          )}

          {/* Destination marker */}
          {destination && (
            <Marker 
              position={destination}
              icon={L.divIcon({
                html: `
                  <div style="
                    background-color: #ef4444;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    border: 3px solid white;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                  "></div>
                `,
                className: 'destination-marker',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
              })}
            >
              <Popup>Destination</Popup>
            </Marker>
          )}
          
          {/* Waterlogging report markers */}
          {reports?.map((report: WaterlogReport) => (
            <Marker
              key={report.id}
              position={[report.latitude, report.longitude]}
              icon={createSeverityIcon(report.severity)}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <div className="flex items-center space-x-2 mb-2">
                    <StatusIndicator status={report.severity} size="sm" />
                    <span className="font-semibold capitalize">{report.severity}</span>
                  </div>
                  <div className="font-medium mb-1">{report.location}</div>
                  <div className="text-sm text-muted-foreground mb-2">
                    {report.description || "No description provided"}
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{report.upvotes} upvotes</span>
                    <span>{formatTimeAgo(report.createdAt)}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </Card>

      {/* Map Legend */}
      <div className="mt-4 bg-card rounded-lg p-4 border" data-testid="map-legend">
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center space-x-2">
            <StatusIndicator status="safe" size="sm" />
            <span>Safe - No waterlogging</span>
          </div>
          <div className="flex items-center space-x-2">
            <StatusIndicator status="moderate" size="sm" />
            <span>Moderate - Passable with caution</span>
          </div>
          <div className="flex items-center space-x-2">
            <StatusIndicator status="severe" size="sm" />
            <span>Severe - Avoid this route</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Your location</span>
          </div>
          {showRouting && (
            <div className="flex items-center space-x-2">
              <Navigation className="h-3 w-3 text-muted-foreground" />
              <span>Click routing button, then map to navigate</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}