"use client";

import { useEffect, useRef } from "react";

import mapboxgl, { Map, NavigationControl } from "mapbox-gl";

import "mapbox-gl/dist/mapbox-gl.css";
import { modes } from "@/lib/weather/modes";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function WeatherMap() {
	const container = useRef<HTMLDivElement>(null);

	const map = useRef<Map | null>(null);

	useEffect(() => {
		if (!container.current || map.current) {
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

		map.current = instance;

		instance.addControl(new NavigationControl(), "top-right");

		instance.on("style.load", async () => {
			const response = await fetch("/api/weather/available");
			console.log("test response", response);

			const weather = await response.json();

			console.log("test available", response, weather);

			if (!weather.uid) {
				return;
			}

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
			const mode = modes["temperature"];
			const timestamp = `${weather.times[1]}`.replace(/[-:TZ]/g, "").slice(0, -2);

			instance.addSource("temperature", {
				type: "raster",
				tiles: [`/api/weather/tile/${mode}/${weather.uid}/${timestamp}/{z}/{x}/{y}`],
				tileSize: 256,
				maxzoom: 5,
			});

			instance.addLayer(
				{
					id: "temperature",
					type: "raster",
					source: "temperature",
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
			map.current = null;
		};
	}, []);

	return <div ref={container} className="h-screen w-full" />;
}
