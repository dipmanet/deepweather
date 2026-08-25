"use client";

import { DataContext } from "@/lib/Store/DataContext";
import { modes } from "@/lib/weather/modes";
import { useContext } from "react";

export default function MapControls() {
  const { mapMode, setMapMode } = useContext(DataContext);

  return (
    <div className="absolute left-5 top-5 z-20 rounded-xl bg-white p-3 shadow-lg">
      {Object.entries(modes).map(([key, value]) => (
        <button
          key={key}
          onClick={() => setMapMode(value)}
          className={`block w-full rounded-lg px-4 py-2 text-left ${
            value === mapMode ? "bg-black text-white" : "hover:bg-gray-100"
          }`}
        >
          {mapMode.title}
        </button>
      ))}
    </div>
  );
}
