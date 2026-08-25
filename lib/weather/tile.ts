import { PNG } from "pngjs";
import { getColorFromTemperature, YR_TILE_BASE } from "./tempcolors";
import { modes } from "./modes";

export async function fetchAndRecolorTile(
  mode: string = modes.temperature.code,
  uid: string,
  timestamp: string,
  z: number,
  x: number,
  y: number,
): Promise<Buffer> {
  const url = `${YR_TILE_BASE}/${mode}/${uid}/${timestamp}/tiles/${z}/${x}/${y}.png`;
  //   const url = `https://www./${mode}/${uid}/${timestamp}/tiles/${z}/${x}/${y}.png`;

  console.log("test url", url);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`YR tile request failed: ${response.status}`);
  }

  const sourceBuffer = Buffer.from(await response.arrayBuffer());

  const sourcePng = PNG.sync.read(sourceBuffer);

  const { width, height, data } = sourcePng;

  const outputPng = new PNG({
    width,
    height,
  });

  for (let i = 0; i < data.length; i += 4) {
    const red = data[i];

    const temperature = red - 128;

    const color = getColorFromTemperature(temperature);

    const rgb = hexToRgb(color);

    outputPng.data[i] = rgb.r;
    outputPng.data[i + 1] = rgb.g;
    outputPng.data[i + 2] = rgb.b;

    // Preserve alpha
    outputPng.data[i + 3] = data[i + 3];
  }

  return PNG.sync.write(outputPng);
}

function hexToRgb(hex: string) {
  const value = hex.replace("#", "");

  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}
