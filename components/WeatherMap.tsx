import { useContext, useEffect, useRef } from "react";
import mapboxgl, { Map, NavigationControl } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { DataContext } from "@/lib/Store/DataContext";
import { getApiTimeStamp } from "@/lib/utils";
import { ISODateString } from "@/types/weather";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function WeatherMap() {
  const container = useRef<HTMLDivElement>(null);

  const {
    mapRef,
    availableTiles,
    setAvailableTiles,
    mapMode,
    setMapMode,
    mapTime,
    setMapTime,
  } = useContext(DataContext);

  console.log("timestring", new Date().toISOString());

  useEffect(() => {
    const fetchAvailableWeather = async (mode: string) => {
      const response = await fetch(
        `/api/weather/available?mode=${encodeURIComponent(mode)}`,
      );

      const weather = await response.json();

      console.log("test available", response, weather);

      if (!weather.uid) {
        return;
      }

      setAvailableTiles(weather);
    };

    console.log("mode change", mapMode);
    fetchAvailableWeather(mapMode.code);

    return () => {
      // cleanup here if needed
    };
  }, [mapMode, setAvailableTiles]);

  useEffect(() => {
    if (
      !container.current ||
      !availableTiles?.uid ||
      !availableTiles.times?.[0]
    ) {
      return;
    }

    const instance = new Map({
      container: container.current,
      style: "mapbox://styles/mapbox/outdoors-v12",
      center: [84.124008, 28.394857],
      zoom: 6,
      minZoom: 4,
      attributionControl: false,
      preserveDrawingBuffer: true,
    });

    mapRef.current = instance;

    instance.addControl(new NavigationControl(), "top-right");

    instance.on("style.load", async () => {
      const usableLayers = [
        "land",
        "landcover",
        "landuse",
        "contour-line",
        "contour-label",
        "hillshade",
        "land-structure-polygon",
        "land-structure-line",
        "building",
        "admin-1-boundary-bg",
        "admin-0-boundary-bg",
        "admin-1-boundary",
        "admin-0-boundary",
        "admin-0-boundary-disputed",
        "country-label",
      ];
      const layers = instance.getStyle().layers;

      layers.forEach((layer) => {
        if (!usableLayers.includes(layer.id)) {
          instance.removeLayer(layer.id);
        }
      });
      const timestamp = getApiTimeStamp(
        availableTiles?.times?.[0] as ISODateString,
      );
      setMapTime(availableTiles?.times?.[0] as ISODateString);

      instance.addSource("weather_source", {
        type: "raster",
        tiles: [
          `/api/weather/tile/${mapMode?.code}/${availableTiles?.uid}/${timestamp}/{z}/{x}/{y}`,
        ],
        tileSize: 256,
        maxzoom: 5,
      });

      instance.addLayer(
        {
          id: "global_weather",
          type: "raster",
          source: "weather_source",
          paint: {
            "raster-opacity": 1,
            "raster-fade-duration": 0,
            "raster-resampling": "nearest",
          },
        },
        "landuse",
      );
    });

    return () => {
      instance.remove();
      mapRef.current = undefined;
    };
  }, [availableTiles, mapRef]);

  const activeLayerRef = useRef<string>("global_weather");
  const lastTimestampRef = useRef<string | null>(null);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapTime || !availableTiles?.uid || !mapMode?.code) {
      return;
    }

    const timestamp = getApiTimeStamp(mapTime);

    // Skip redundant runs (e.g. the initial mapTime set by the first effect,
    // which already painted "global_weather" with this exact timestamp)
    if (timestamp === lastTimestampRef.current) {
      return;
    }

    const applyUpdate = () => {
      const newTileUrl = `/api/weather/tile/${mapMode.code}/${availableTiles.uid}/${timestamp}/{z}/{x}/{y}`;

      const currentLayerId = activeLayerRef.current;
      const nextLayerId =
        currentLayerId === "global_weather"
          ? "global_weather_b"
          : "global_weather";
      const nextSourceId =
        nextLayerId === "global_weather"
          ? "weather_source"
          : "weather_source_b";

      // Lazily create the crossfade pair the first time we need it
      if (!map.getSource("weather_source_b")) {
        map.addSource("weather_source_b", {
          type: "raster",
          tiles: [newTileUrl],
          tileSize: 256,
          maxzoom: 5,
        });
        map.addLayer(
          {
            id: "global_weather_b",
            type: "raster",
            source: "weather_source_b",
            paint: {
              "raster-opacity": 0,
              "raster-fade-duration": 300,
              "raster-resampling": "nearest",
            },
          },
          "landuse",
        );
      }

      const nextSource = map.getSource(nextSourceId) as
        | mapboxgl.RasterTileSource
        | undefined;

      if (!nextSource) return;

      nextSource.setTiles([newTileUrl]);

      const onSourceData = (e: mapboxgl.MapSourceDataEvent) => {
        if (e.sourceId !== nextSourceId || !map.isSourceLoaded(nextSourceId)) {
          return;
        }
        map.off("sourcedata", onSourceData);

        map.setPaintProperty(nextLayerId, "raster-opacity", 1);
        map.setPaintProperty(currentLayerId, "raster-opacity", 0);

        activeLayerRef.current = nextLayerId;
        lastTimestampRef.current = timestamp;
      };

      map.on("sourcedata", onSourceData);
    };

    if (map.isStyleLoaded()) {
      applyUpdate();
    } else {
      map.once("styledata", applyUpdate);
    }
  }, [mapTime]);

  return (
    <>
      <div ref={container} className="h-screen w-full" />
    </>
  );
}
