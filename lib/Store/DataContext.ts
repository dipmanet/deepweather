import React from "react";
import { AvailableWeatherTiles } from "../weather/yr";
import { modes, ModeType } from "../weather/modes";
import { ISODateString } from "@/types/weather";

export interface DataContextType {
  mapRef: React.RefObject<mapboxgl.Map | undefined>;
  mapMode: ModeType;
  setMapMode: React.Dispatch<ModeType>;
  availableTiles: AvailableWeatherTiles | { [key: string]: string };
  setAvailableTiles: React.Dispatch<AvailableWeatherTiles>;
  mapTime: ISODateString | undefined;
  setMapTime: React.Dispatch<ISODateString>;
  prevMapTime: ISODateString | undefined;
  setPrevMapTime: React.Dispatch<ISODateString>;
}

export const initDataContext: DataContextType = {
  mapRef: { current: undefined },
  mapMode: modes["temperature"],
  setMapMode: () => undefined,
  availableTiles: {},
  setAvailableTiles: () => undefined,
  mapTime: undefined,
  setMapTime: () => undefined,
  prevMapTime: undefined,
  setPrevMapTime: () => undefined,
};

export const DataContext =
  React.createContext<DataContextType>(initDataContext);
