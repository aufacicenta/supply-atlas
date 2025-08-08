import mapboxgl from "mapbox-gl";

// Dummy data for Yucatán henequén trade routes
export const henequenTradeRoutes = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: "route-1",
        product: "Henequén",
        origin: "Mérida",
        destination: "New Orleans",
        volume: 50000,
        year: 1900,
        company: "International Harvester Co.",
      },
      geometry: {
        type: "LineString",
        coordinates: [
          [-89.6217, 20.9674], // Mérida
          [-90.0715, 29.9511], // New Orleans
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "route-2",
        product: "Henequén",
        origin: "Progreso",
        destination: "New York",
        volume: 75000,
        year: 1905,
        company: "Plymouth Cordage Company",
      },
      geometry: {
        type: "LineString",
        coordinates: [
          [-89.6667, 21.2833], // Progreso
          [-74.006, 40.7128], // New York
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "route-3",
        product: "Henequén",
        origin: "Sisal",
        destination: "Liverpool",
        volume: 35000,
        year: 1895,
        company: "British Trading Co.",
      },
      geometry: {
        type: "LineString",
        coordinates: [
          [-90.0333, 21.1667], // Sisal
          [-3.0, 53.4], // Liverpool
        ],
      },
    },
  ],
};

// Dummy data for production sites
export const productionSites = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: "prod-1",
        name: "Hacienda Yaxcopoil",
        product: "Henequén",
        production: 12000,
        year: 1900,
        owner: "Familia Peón",
      },
      geometry: {
        type: "Point",
        coordinates: [-89.7167, 20.5333],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "prod-2",
        name: "Hacienda San José Cholul",
        product: "Henequén",
        production: 8500,
        year: 1900,
        owner: "Familia Molina",
      },
      geometry: {
        type: "Point",
        coordinates: [-89.5833, 20.8333],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "prod-3",
        name: "Hacienda Sotuta de Peón",
        product: "Henequén",
        production: 15000,
        year: 1900,
        owner: "Familia Peón",
      },
      geometry: {
        type: "Point",
        coordinates: [-89.0167, 20.6],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "prod-4",
        name: "Hacienda Xcanchakán",
        product: "Henequén",
        production: 10000,
        year: 1900,
        owner: "Familia Escalante",
      },
      geometry: {
        type: "Point",
        coordinates: [-89.4667, 20.7],
      },
    },
  ],
};

// Dummy data for consumer markets
export const consumerMarkets = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: "consumer-1",
        name: "New Orleans",
        country: "United States",
        industry: "Agricultural Equipment",
        consumption: 50000,
        year: 1900,
        mainUse: "Binder twine for grain harvesting",
        companies: ["International Harvester Co.", "Deering Harvester Company"],
      },
      geometry: {
        type: "Point",
        coordinates: [-90.0715, 29.9511],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "consumer-2",
        name: "New York",
        country: "United States",
        industry: "Shipping & Maritime",
        consumption: 75000,
        year: 1905,
        mainUse: "Ship rigging and maritime ropes",
        companies: ["Plymouth Cordage Company", "American Manufacturing Co."],
      },
      geometry: {
        type: "Point",
        coordinates: [-74.006, 40.7128],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "consumer-3",
        name: "Liverpool",
        country: "United Kingdom",
        industry: "Textile & Shipping",
        consumption: 35000,
        year: 1895,
        mainUse: "Industrial ropes and textile manufacturing",
        companies: ["British Trading Co.", "Liverpool Rope Works"],
      },
      geometry: {
        type: "Point",
        coordinates: [-3.0, 53.4],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "consumer-4",
        name: "Chicago",
        country: "United States",
        industry: "Agricultural Equipment Manufacturing",
        consumption: 45000,
        year: 1902,
        mainUse: "McCormick reaper binder twine",
        companies: ["McCormick Harvesting Machine Company"],
      },
      geometry: {
        type: "Point",
        coordinates: [-87.6298, 41.8781],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "consumer-5",
        name: "Hamburg",
        country: "Germany",
        industry: "Maritime & Industrial",
        consumption: 28000,
        year: 1898,
        mainUse: "Ship cables and industrial applications",
        companies: ["Hamburg-Amerika Line", "Norddeutscher Lloyd"],
      },
      geometry: {
        type: "Point",
        coordinates: [9.9937, 53.5511],
      },
    },
  ],
};

// Dummy data for territories (Yucatán municipalities with henequén production)
export const territories = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: "territory-1",
        name: "Mérida Region",
        product: "Henequén",
        productionLevel: "high",
        year: 1900,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-89.8, 20.8],
            [-89.4, 20.8],
            [-89.4, 21.1],
            [-89.8, 21.1],
            [-89.8, 20.8],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "territory-2",
        name: "Motul Region",
        product: "Henequén",
        productionLevel: "medium",
        year: 1900,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-89.4, 21.0],
            [-89.1, 21.0],
            [-89.1, 21.2],
            [-89.4, 21.2],
            [-89.4, 21.0],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        id: "territory-3",
        name: "Izamal Region",
        product: "Henequén",
        productionLevel: "medium",
        year: 1900,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-89.1, 20.8],
            [-88.8, 20.8],
            [-88.8, 21.0],
            [-89.1, 21.0],
            [-89.1, 20.8],
          ],
        ],
      },
    },
  ],
};

// Layer configurations
export const mapLayers = {
  territories: {
    id: "territories-layer",
    type: "fill" as "fill",
    source: "territories",
    paint: {
      ["fill-color"]: [
        "match",
        ["get", "productionLevel"],
        "high",
        "#2d7f2d",
        "medium",
        "#5fa85f",
        "low",
        "#8fc98f",
        "#cccccc",
      ],
      "fill-opacity": 0.3,
      "fill-outline-color": "#1a5c1a",
    },
  },
  territoriesOutline: {
    id: "territories-outline",
    type: "line" as "line",
    source: "territories",
    paint: {
      "line-color": "#1a5c1a",
      "line-width": 2,
    },
  },
  tradeRoutes: {
    id: "trade-routes-layer",
    type: "line" as "line",
    source: "trade-routes",
    paint: {
      "line-color": "#ff6b35",
      "line-width": [
        "interpolate",
        ["linear"],
        ["get", "volume"],
        0,
        1,
        50000,
        3,
        100000,
        5,
      ],
      "line-opacity": 0.7,
      "line-dasharray": [2, 1],
    },
  },
  tradeRoutesArrows: {
    id: "trade-routes-arrows",
    type: "symbol" as "symbol",
    source: "trade-routes",
    layout: {
      "symbol-placement": "line",
      "symbol-spacing": 100,
      "icon-image": "arrow",
      "icon-size": 0.5,
      "icon-rotate": 90,
      "icon-rotation-alignment": "map",
    },
  },
  productionSites: {
    id: "production-sites-layer",
    type: "circle" as "circle",
    source: "production-sites",
    paint: {
      "circle-radius": [
        "interpolate",
        ["linear"],
        ["get", "production"],
        0,
        5,
        10000,
        10,
        20000,
        15,
      ],
      "circle-color": "#8b4513",
      "circle-stroke-color": "#ffffff",
      "circle-stroke-width": 2,
      "circle-opacity": 0.8,
    },
  },
  productionLabels: {
    id: "production-labels",
    type: "symbol" as "symbol",
    source: "production-sites",
    layout: {
      "text-field": ["get", "name"],
      "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
      "text-size": 12,
      "text-offset": [0, 1.5],
      "text-anchor": "top",
    },
    paint: {
      "text-color": "#333333",
      "text-halo-color": "#ffffff",
      "text-halo-width": 2,
    },
  },
  consumerMarkets: {
    id: "consumer-markets-layer",
    type: "circle" as "circle",
    source: "consumer-markets",
    paint: {
      "circle-radius": [
        "interpolate",
        ["linear"],
        ["get", "consumption"],
        0,
        8,
        30000,
        12,
        50000,
        16,
        75000,
        20,
      ],
      "circle-color": "#4169e1",
      "circle-stroke-color": "#ffffff",
      "circle-stroke-width": 2,
      "circle-opacity": 0.8,
    },
  },
  consumerLabels: {
    id: "consumer-labels",
    type: "symbol" as "symbol",
    source: "consumer-markets",
    layout: {
      "text-field": ["get", "name"],
      "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
      "text-size": 13,
      "text-offset": [0, -1.8],
      "text-anchor": "bottom",
    },
    paint: {
      "text-color": "#1e3a8a",
      "text-halo-color": "#ffffff",
      "text-halo-width": 2,
    },
  },
};

// Function to add all layers to the map
export const addMapLayers = (map: mapboxgl.Map) => {
  // Add sources
  map.addSource("territories", {
    type: "geojson",
    data: territories as any,
  });

  map.addSource("trade-routes", {
    type: "geojson",
    data: henequenTradeRoutes as any,
  });

  map.addSource("production-sites", {
    type: "geojson",
    data: productionSites as any,
  });

  map.addSource("consumer-markets", {
    type: "geojson",
    data: consumerMarkets as any,
  });

  // Add layers in correct order (bottom to top)
  map.addLayer(mapLayers.territories);
  map.addLayer(mapLayers.territoriesOutline);
  map.addLayer(mapLayers.tradeRoutes);
  map.addLayer(mapLayers.productionSites);
  map.addLayer(mapLayers.productionLabels);
  map.addLayer(mapLayers.consumerMarkets);
  map.addLayer(mapLayers.consumerLabels);

  // Add arrow image for trade routes (custom icon)
  map.loadImage(
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAbwAAAG8B8aLcQwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAC5SURBVCiRnZExDoMwDEV/UKoOHXoADlyAC3AAFm7QG3CUHqEH6NKVpUuHDh0QUhESVQpYtkhVSYnT/8+2/m8b4M8xwBFYAVtgDhyALbACjv9BNsAFuAMPIAGegDtwATZDkDVwBd5AFhEZkAJXYN0HmQE34NUDiUgWQW7ArBOyAM5A0gMRkQQ4A4sWsgTOQOwBRSQGzsASQFV3wBaIRpAI2Krqrjn0Vn0Xf8E3sAc+fZC9P/tWXRd/wRe5HDB8pSTwXAAAAABJRU5ErkJggg==",
    (error, image) => {
      if (!error && image) {
        map.addImage("arrow", image);
      }
    },
  );

  // Add click handlers for production sites
  map.on("click", "production-sites-layer", (e) => {
    if (e.features && e.features[0]) {
      const properties = e.features[0].properties;

      new mapboxgl.Popup({
        className: "mapbox-popup-custom",
        maxWidth: "320px",
      })
        .setLngLat(e.lngLat)
        .setHTML(
          `
          <div class="p-4 bg-background">
            <h3 class="text-lg font-bold text-foreground mb-3">${properties?.name}</h3>
            <div class="space-y-2 text-sm">
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Product:</span>
                <span class="text-foreground">${properties?.product}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Production:</span>
                <span class="text-foreground">${properties?.production} tons/year</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Owner:</span>
                <span class="text-foreground">${properties?.owner}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Year:</span>
                <span class="text-foreground">${properties?.year}</span>
              </div>
            </div>
          </div>
        `,
        )
        .addTo(map);
    }
  });

  // Add click handlers for consumer markets
  map.on("click", "consumer-markets-layer", (e) => {
    if (e.features && e.features[0]) {
      const properties = e.features[0].properties;
      const companies = properties?.companies
        ? JSON.parse(properties.companies)
        : [];

      new mapboxgl.Popup({
        className: "mapbox-popup-custom",
        maxWidth: "380px",
      })
        .setLngLat(e.lngLat)
        .setHTML(
          `
          <div class="p-4 bg-background">
            <h3 class="text-lg font-bold text-foreground mb-3">${properties?.name}, ${properties?.country}</h3>
            <div class="space-y-2 text-sm">
              <div class="flex flex-col">
                <span class="font-semibold text-foreground/70">Industry:</span>
                <span class="text-foreground">${properties?.industry}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Consumption:</span>
                <span class="text-foreground">${properties?.consumption} tons/year</span>
              </div>
              <div class="flex flex-col">
                <span class="font-semibold text-foreground/70">Main Use:</span>
                <span class="text-foreground">${properties?.mainUse}</span>
              </div>
              <div class="flex flex-col">
                <span class="font-semibold text-foreground/70 mb-1">Companies:</span>
                <ul class="list-disc list-inside text-foreground space-y-1">
                  ${companies.map((company: string) => `<li class="ml-2">${company}</li>`).join("")}
                </ul>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Year:</span>
                <span class="text-foreground">${properties?.year}</span>
              </div>
            </div>
          </div>
        `,
        )
        .addTo(map);
    }
  });

  // Add click handlers for trade routes
  map.on("click", "trade-routes-layer", (e) => {
    if (e.features && e.features[0]) {
      const properties = e.features[0].properties;

      new mapboxgl.Popup({
        className: "mapbox-popup-custom",
        maxWidth: "320px",
      })
        .setLngLat(e.lngLat)
        .setHTML(
          `
          <div class="p-4 bg-background">
            <h3 class="text-lg font-bold text-foreground mb-3">Trade Route</h3>
            <div class="space-y-2 text-sm">
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Product:</span>
                <span class="text-foreground">${properties?.product}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">From:</span>
                <span class="text-foreground">${properties?.origin}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">To:</span>
                <span class="text-foreground">${properties?.destination}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Volume:</span>
                <span class="text-foreground">${properties?.volume} tons</span>
              </div>
              <div class="flex flex-col">
                <span class="font-semibold text-foreground/70">Company:</span>
                <span class="text-foreground">${properties?.company}</span>
              </div>
              <div class="flex">
                <span class="font-semibold text-foreground/70 mr-2">Year:</span>
                <span class="text-foreground">${properties?.year}</span>
              </div>
            </div>
          </div>
        `,
        )
        .addTo(map);
    }
  });

  // Change cursor on hover for all interactive layers
  const interactiveLayers = [
    "production-sites-layer",
    "consumer-markets-layer",
    "trade-routes-layer",
  ];

  interactiveLayers.forEach((layer) => {
    map.on("mouseenter", layer, () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", layer, () => {
      map.getCanvas().style.cursor = "";
    });
  });
};
