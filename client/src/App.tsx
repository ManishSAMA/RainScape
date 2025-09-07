import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import * as L from "leaflet";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

function App() {
  useEffect(() => {
    const map = L.map("map").setView([28.463, 77.028], 14); // Center on Gurgaon

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Example Gurgaon-only routes
    const routes = [
      {
        waypoints: [
          L.latLng(28.4652, 77.0220), // Fountain Chowk
          L.latLng(28.4675, 77.0332), // Civil Lines
        ],
        severity: "clear", // green
      },
      {
        waypoints: [
          L.latLng(28.4675, 77.0332), // Civil Lines
          L.latLng(28.4712, 77.0265), // Sector 12
        ],
        severity: "moderate", // orange
      },
      {
        waypoints: [
          L.latLng(28.4652, 77.0220), // Fountain Chowk
          L.latLng(28.4712, 77.0265), // Sector 12
        ],
        severity: "waterlogged", // red
      },
    ];

    // Define severity colors
    const severityColors: Record<string, string> = {
      clear: "green",
      moderate: "orange",
      waterlogged: "red",
    };

    // Add routes
    routes.forEach((route) => {
      L.Routing.control({
        waypoints: route.waypoints,
        lineOptions: {
          styles: [
            { color: severityColors[route.severity], weight: 6, opacity: 0.8 },
          ],
        },
        show: true,
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: false,
      }).addTo(map);
    });

    // Legend
    const legend = L.control({ position: "bottomleft" });
    legend.onAdd = function () {
      const div = L.DomUtil.create("div", "info legend");
      div.innerHTML = `
        <h4>Route Status</h4>
        <i style="background:green; width:20px; height:10px; display:inline-block;"></i> Clear<br/>
        <i style="background:orange; width:20px; height:10px; display:inline-block;"></i> Moderate<br/>
        <i style="background:red; width:20px; height:10px; display:inline-block;"></i> Waterlogged
      `;
      return div;
    };
    legend.addTo(map);
  }, []);

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <div id="map" style={{ height: "100%", width: "100%" }}></div>
    </div>
  );
}

export default App;
