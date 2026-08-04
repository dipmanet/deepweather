import { fetchAndRecolorTile } from "@/lib/weather/tile";

interface Params {
	params: Promise<{
		mode: string;
		uid: string;
		ts: string;
		z: string;
		x: string;
		y: string;
	}>;
}

export async function GET(_request: Request, { params }: Params) {
	const { mode, uid, ts, z, x, y } = await params;

	console.log("test print request tile", uid, ts, z, x, y);

	try {
		const png = await fetchAndRecolorTile(mode, uid, ts, Number(z), Number(x), Number(y));

		return new Response(new Uint8Array(png), {
			headers: {
				"Content-Type": "image/png",

				"Cache-Control": "public, max-age=600, s-maxage=600",
			},
		});
	} catch (error) {
		console.error("Weather tile error:", error);

		return new Response("Failed to process weather tile", {
			status: 500,
		});
	}
}
