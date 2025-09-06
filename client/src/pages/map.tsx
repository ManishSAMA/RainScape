import { RealMap } from "@/components/map/real-map";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Map() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Interactive Map</h1>
            <p className="text-muted-foreground">Real-time waterlogging conditions with route planning</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" data-testid="button-back-dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        {/* Map Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Map Instructions</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <h4 className="font-medium mb-1">Navigation:</h4>
              <ul className="space-y-1">
                <li>• Use zoom controls to adjust view</li>
                <li>• Click center button to find your location</li>
                <li>• Click on markers to see report details</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-1">Routing:</h4>
              <ul className="space-y-1">
                <li>• Click routing button to start navigation</li>
                <li>• Click on map to set destination</li>
                <li>• Route will avoid waterlogged areas</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full Screen Map */}
        <RealMap showRouting={true} />
      </div>
    </div>
  );
}