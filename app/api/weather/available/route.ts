import { modes } from "@/lib/weather/modes";
import { getAvailableWeatherTiles } from "@/lib/weather/yr";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const mode = searchParams.get("mode") ?? modes.temperature.code;

    const data = await getAvailableWeatherTiles(mode);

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
