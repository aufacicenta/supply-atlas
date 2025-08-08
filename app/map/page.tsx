"use client";

import { useMapContext } from "@/context/map/useMapContext";

import { Switch } from "@heroui/switch";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef } from "react";

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<mapboxgl.Map | null>(null);

  const { setMap, getMapLayers, layers, toggleLayer, isMapLoaded } =
    useMapContext();

  useEffect(() => {
    getMapLayers();
  }, [getMapLayers]);

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    // Set the Mapbox access token
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_API_KEY || "";

    // Initialize the map
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [-89.6217, 20.9674], // Centered on Mérida, Yucatán
      zoom: 7,
      projection: "globe",
    });

    mapInstance.current = map;

    // Add navigation controls
    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Add scale control
    map.addControl(
      new mapboxgl.ScaleControl({
        maxWidth: 200,
        unit: "metric",
      }),
      "bottom-left",
    );

    // Set map in context
    setMap(map);

    // Clean up on unmount
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [setMap]);

  // Add custom styles for Mapbox popups
  useEffect(() => {
    const style = document.createElement("style");

    style.textContent = `
      .mapbox-popup-custom .mapboxgl-popup-content {
        padding: 0;
        border-radius: 0.75rem;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
      }
      .mapbox-popup-custom .mapboxgl-popup-close-button {
        font-size: 1.25rem;
        padding: 0.5rem;
        color: hsl(var(--foreground) / 0.5);
      }
      .mapbox-popup-custom .mapboxgl-popup-close-button:hover {
        color: hsl(var(--foreground));
        background-color: hsl(var(--foreground) / 0.1);
      }
      .mapbox-popup-custom .mapboxgl-popup-tip {
        border-top-color: hsl(var(--background));
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="map-container fixed top-0 left-0 h-screen w-screen">
      <div ref={mapContainer} className="map h-full w-full" />

      {/* Layer toggle controls */}
      {isMapLoaded && (
        <div className="rounded-large bg-background/95 shadow-medium absolute top-4 left-4 z-10 p-5 backdrop-blur-md">
          <h3 className="text-foreground mb-4 text-lg font-semibold">
            Map Layers
          </h3>
          <div className="flex flex-col gap-4">
            <Switch
              isSelected={layers.territories}
              size="sm"
              onValueChange={() => toggleLayer("territories")}
            >
              <span className="text-foreground text-sm">Territories</span>
            </Switch>
            <Switch
              isSelected={layers.tradeRoutes}
              size="sm"
              onValueChange={() => toggleLayer("tradeRoutes")}
            >
              <span className="text-foreground text-sm">Trade Routes</span>
            </Switch>
            <Switch
              isSelected={layers.productionSites}
              size="sm"
              onValueChange={() => toggleLayer("productionSites")}
            >
              <span className="text-foreground text-sm">Production Sites</span>
            </Switch>
            <Switch
              isSelected={layers.consumerMarkets}
              size="sm"
              onValueChange={() => toggleLayer("consumerMarkets")}
            >
              <span className="text-foreground text-sm">Consumer Markets</span>
            </Switch>
          </div>
        </div>
      )}
    </div>
  );
}
