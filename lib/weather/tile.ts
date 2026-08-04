import sharp from "sharp";

import { getColorFromTemperature } from "./tempcolors";

export const YR_TILE_BASE = "https://tiles.yr.no/api";

export async function fetchAndRecolorTile(
	mode: string = "air-temperature",
	uid: string,
	timestamp: string,
	z: number,
	x: number,
	y: number,
): Promise<Buffer> {
	const url = `${YR_TILE_BASE}/${mode}/${uid}/${timestamp}/tiles/${z}/${x}/${y}.png`;
	console.log("test url", url);

	const response = await fetch(url);

	console.log("test map", response);

	if (!response.ok) {
		throw new Error(`YR tile request failed: ${response.status}`);
	}

	const sourceBuffer = Buffer.from(await response.arrayBuffer());

	const { data, info } = await sharp(sourceBuffer).removeAlpha().raw().toBuffer({
		resolveWithObject: true,
	});

	const output = Buffer.alloc(info.width * info.height * 3);

	for (let i = 0; i < data.length; i += 3) {
		const red = data[i];

		const temperature = red - 128;

		const color = getColorFromTemperature(temperature);

		const rgb = hexToRgb(color);

		output[i] = rgb.r;

		output[i + 1] = rgb.g;

		output[i + 2] = rgb.b;
	}

	return sharp(output, {
		raw: {
			width: info.width,
			height: info.height,
			channels: 3,
		},
	})
		.png()
		.toBuffer();
}

function hexToRgb(hex: string) {
	const value = hex.replace("#", "");

	return {
		r: parseInt(value.slice(0, 2), 16),

		g: parseInt(value.slice(2, 4), 16),

		b: parseInt(value.slice(4, 6), 16),
	};
}
