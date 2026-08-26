export type WeatherVariable =
  | "temperature"
  | "precipitation"
  | "wind"
  | "clouds"
  | "humidity"
  | "pressure";

type Year = `${number}${number}${number}${number}`;
type Month = `${number}${number}`;
type Day = `${number}${number}`;
type Hours = `${number}${number}`;
type Minutes = `${number}${number}`;
type Seconds = `${number}${number}`;
type Milliseconds = `${number}${number}${number}`;

export type ISODateString =
  `${Year}-${Month}-${Day}T${Hours}:${Minutes}:${Seconds}.${Milliseconds}Z`;
