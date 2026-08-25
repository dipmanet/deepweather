import { modes, ModeType } from "./modes";
import { YR_TILE_BASE } from "./tempcolors";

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

export async function getAvailableWeatherTiles(
  mode: string = modes.temperature.code,
): Promise<AvailableWeatherTiles> {
  const weatherUrl = `${YR_TILE_BASE}/${mode}/`;

  const response = await fetch(weatherUrl, {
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

  const uid = firstTileUrl.split(`/${mode}/`)[1]?.split("/")[0] ?? null;

  const times = data.times.map((entry) => entry.time);

  return {
    uid,
    times,
  };
}
