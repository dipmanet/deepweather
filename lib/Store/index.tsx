"use client";

import { ReactNode, useState } from "react";
import { initDataContext, DataContext, DataContextType } from "./DataContext";

const Store = ({ children }: { children: ReactNode }) => {
  const mapRef = initDataContext.mapRef;
  const [mapMode, setMapMode] = useState(initDataContext.mapMode);
  const [availableTiles, setAvailableTiles] = useState(
    initDataContext.availableTiles,
  );
  const [mapTime, setMapTime] = useState(initDataContext.mapTime);
  const [prevMapTime, setPrevMapTime] = useState(initDataContext.prevMapTime);

  // all initial states
  const valuesDataContext: DataContextType = {
    mapRef,
    mapMode,
    setMapMode,
    availableTiles,
    setAvailableTiles,

    mapTime,
    setMapTime,
    prevMapTime,
    setPrevMapTime,
  };

  return (
    <DataContext.Provider value={valuesDataContext}>
      {children}
    </DataContext.Provider>
  );
};

export default Store;
