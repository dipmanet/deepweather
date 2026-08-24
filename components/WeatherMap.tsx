import { useContext, useEffect, useRef } from "react";
import mapboxgl, { Map, NavigationControl } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { modes } from "@/lib/weather/modes";
import { DataContext } from "@/lib/Store/DataContext";
import TimeSlider from "./TimeSlider";
import WeatherLegend from "./WeatherLegend";
import MapControls from "./MapControls";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function WeatherMap() {
  const container = useRef<HTMLDivElement>(null);

  const { mapRef, availableTiles, setAvailableTiles, mapMode, setMapMode } =
    useContext(DataContext);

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
    fetchAvailableWeather(mapMode);

    return () => {
      // cleanup here if needed
    };
  }, [mapMode, setAvailableTiles]);

  useEffect(() => {
    if (
      !container.current ||
      !availableTiles?.uid ||
      !availableTiles.times?.[1]
    ) {
      return;
    }

    const instance = new Map({
      container: container.current,
      style: "mapbox://styles/mapbox/outdoors-v12",
      center: [84.124008, 28.394857],
      zoom: 5,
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
      const timestamp = `${availableTiles.times[1]}`
        .replace(/[-:TZ]/g, "")
        .slice(0, -2);

      instance.addSource("weather_source", {
        type: "raster",
        tiles: [
          `/api/weather/tile/${mapMode}/${availableTiles.uid}/${timestamp}/{z}/{x}/{y}`,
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

  return (
    <>
      <div ref={container} className="h-screen w-full" />
      <TimeSlider />
      <WeatherLegend />
      <MapControls variable={mapMode} onChange={setMapMode} />
    </>
  );
}
