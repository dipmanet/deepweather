"use client";

import { useEffect, useRef } from "react";

import { Map, NavigationControl } from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";
import { YR_TILE_BASE } from "@/lib/weather/tile";

export default function WeatherMap() {
	const container = useRef<HTMLDivElement>(null);

	const map = useRef<Map | null>(null);

	useEffect(() => {
		if (!container.current || map.current) {
			return;
		}

		const instance = new Map({
			container: container.current,

			style: "https://tiles.openfreemap.org/styles/liberty",

			center: [0, 20],

			zoom: 4,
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
			const mode = "air-temperature";
			const timestamp = `${weather.times[1]}`.replace(/[-:TZ]/g, "").slice(0, -2);
			console.log("test timestatmp", timestamp);

			instance.addSource("temperature", {
				type: "raster",
				// tiles: [`/api/weather/tile/${mode}/${weather.uid}/${timestamp}/{z}/{x}/{y}`],
				tiles: [
					`https://tiles.yr.no/api/${mode}/${weather.uid}/${timestamp}/tiles/{z}/{x}/{y}.png`,
				],
				tileSize: 256,
			});

			instance.addLayer({
				id: "temperature",

				type: "raster",

				source: "temperature",

				paint: {
					"raster-opacity": 0.8,
					"raster-fade-duration": 0,
				},
			});
		});

		return () => {
			instance.remove();
			map.current = null;
		};
	}, []);

	return <div ref={container} className="h-screen w-full" />;
}
