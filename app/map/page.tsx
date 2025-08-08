"use client";

import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef } from "react";

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Set the Mapbox access token
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_API_KEY || "";

    // Initialize the map
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/light-v11", // You can change to dark-v11, streets-v12, etc.
      center: [-90, 20], // Centered on Yucatan Peninsula region
      zoom: 5,
      projection: "globe", // Enable globe projection for better world view
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Add scale control
    map.current.addControl(
      new mapboxgl.ScaleControl({
        maxWidth: 200,
        unit: "metric",
      }),
      "bottom-left",
    );

    // Clean up on unmount
    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  return (
    <div className="map-container fixed top-0 left-0 h-screen w-screen">
      <div ref={mapContainer} className="map h-full w-full" />
    </div>
  );
}
