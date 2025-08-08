import { ReactNode } from "react";

export type MapContextControllerProps = {
  children: ReactNode;
};

export type MapContextType = {
  map: mapboxgl.Map | null;
  setMap: (map: mapboxgl.Map) => void;
  isMapLoaded: boolean;
  layers: {
    territories: boolean;
    tradeRoutes: boolean;
    productionSites: boolean;
    consumerMarkets: boolean;
  };
  toggleLayer: (layerName: keyof MapContextType["layers"]) => void;
  getMapLayers: () => void;
};
