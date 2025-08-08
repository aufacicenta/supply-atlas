"use client";

import { useCallback, useState } from "react";

import { MapContext } from "./MapContext";
import { MapContextControllerProps, MapContextType } from "./MapContext.types";

import { addMapLayers } from "@/lib/mapbox/layers";

export const MapContextController = ({
  children,
}: MapContextControllerProps) => {
  const [map, setMapState] = useState<mapboxgl.Map | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [layers, setLayers] = useState({
    territories: true,
    tradeRoutes: true,
    productionSites: true,
    consumerMarkets: true,
  });

  const setMap = useCallback((mapInstance: mapboxgl.Map) => {
    setMapState(mapInstance);

    // Add layers when map is ready
    mapInstance.on("load", () => {
      addMapLayers(mapInstance);
      setIsMapLoaded(true);
    });
  }, []);

  const toggleLayer = useCallback(
    (layerName: keyof typeof layers) => {
      if (!map) return;

      const newState = !layers[layerName];

      setLayers((prev) => ({ ...prev, [layerName]: newState }));

      // Toggle visibility for the corresponding layers
      const layerIds: Record<string, string[]> = {
        territories: ["territories-layer", "territories-outline"],
        tradeRoutes: ["trade-routes-layer", "trade-routes-arrows"],
        productionSites: ["production-sites-layer", "production-labels"],
        consumerMarkets: ["consumer-markets-layer", "consumer-labels"],
      };

      layerIds[layerName].forEach((layerId) => {
        if (map.getLayer(layerId)) {
          map.setLayoutProperty(
            layerId,
            "visibility",
            newState ? "visible" : "none",
          );
        }
      });
    },
    [map, layers],
  );

  const getMapLayers = useCallback(() => {
    console.log("Getting map layers...");
    // This function can be expanded to fetch real data
    // For now, the layers are added when the map loads
  }, []);

  const props: MapContextType = {
    map,
    setMap,
    isMapLoaded,
    layers,
    toggleLayer,
    getMapLayers,
  };

  return <MapContext.Provider value={props}>{children}</MapContext.Provider>;
};
