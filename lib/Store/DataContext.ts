import React from "react";
import { AvailableWeatherTiles } from "../weather/yr";
import { modes, ModeType } from "../weather/modes";

export interface DataContextType {
  mapRef: React.RefObject<mapboxgl.Map | undefined>;
  mapMode: ModeType;
  setMapMode: React.Dispatch<ModeType>;
  availableTiles: AvailableWeatherTiles | object;
  setAvailableTiles: React.Dispatch<AvailableWeatherTiles>;
  mapTime: Date;
  setMapTime: React.Dispatch<Date>;
  prevMapTime: Date | null;
  setPrevMapTime: React.Dispatch<Date>;
}

export const initDataContext: DataContextType = {
  mapRef: { current: undefined },
  mapMode: modes["temperature"],
  setMapMode: () => undefined,
  availableTiles: {},
  setAvailableTiles: () => undefined,
  mapTime: new Date(),
  setMapTime: () => undefined,
  prevMapTime: null,
  setPrevMapTime: () => undefined,
};

export const DataContext =
  React.createContext<DataContextType>(initDataContext);
