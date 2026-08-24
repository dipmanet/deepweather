import { YR_TILE_BASE } from "./tempcolors";

const YR_TEMPERATURE_URL = `${YR_TILE_BASE}/air-temperature/`;

export interface YrTileTime {
	time: string;
	tiles?: {
		png?: string;
	};
}

export interface YrTemperatureResponse {
	times: YrTileTime[];
}

export interface AvailableWeatherTiles {
	uid: string | null;
	times: string[];
}

export async function getAvailableTemperatureTiles(): Promise<AvailableWeatherTiles> {
	const response = await fetch(YR_TEMPERATURE_URL, {
		next: {
			revalidate: 300,
		},
	});

	if (!response.ok) {
		throw new Error(`YR API failed: ${response.status}`);
	}

	const data = (await response.json()) as YrTemperatureResponse;

	if (!data.times?.length) {
		return {
			uid: null,
			times: [],
		};
	}

	const firstTileUrl = data.times[0]?.tiles?.png;

	if (!firstTileUrl) {
		return {
			uid: null,
			times: [],
		};
	}

	const uid = firstTileUrl.split("/air-temperature/")[1]?.split("/")[0] ?? null;

	const times = data.times.map((entry) => entry.time);

	return {
		uid,
		times,
	};
}
