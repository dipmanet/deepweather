import { getAvailableTemperatureTiles } from "@/lib/weather/yr";

export async function GET() {
	try {
		const data = await getAvailableTemperatureTiles();

		return Response.json(data);
	} catch (error) {
		console.error("Failed to fetch available tiles:", error);

		return Response.json(
			{
				error: "Failed to fetch available weather tiles",
			},
			{
				status: 500,
			},
		);
	}
}
