export interface ModeType {
  title: string;
  code: string;
}

export const modes: { [mode: string]: ModeType } = {
  temperature: {
    title: "Temperature",
    code: "air-temperature",
  },
  //   precipitation: "precipitation-nowcast",
  wind: {
    code: "wind",
    title: "Wind Speed",
  },
};

// "temperature",
//         "precipitation",
//         "wind",
//         "clouds",
//         "humidity",
//         "pressure",
