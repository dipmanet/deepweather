import React, { useContext, useEffect, useRef, useState } from "react";
import {
  CloudSun,
  ThermometerSun,
  CloudRain,
  Wind,
  Play,
  Pause,
  Navigation,
} from "lucide-react";
import { DataContext } from "@/lib/Store/DataContext";
import { ISODateString } from "@/types/weather";
import { getLocalISOString } from "@/lib/utils";

export default function TimelineSlider() {
  const { availableTiles, mapTime, setMapTime } = useContext(DataContext);
  const mapPlayer = useRef(null);

  const [selectedHourIndex, setSelectedHourIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearPlaybackInterval = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const times = availableTiles?.times || [];
  const noApiTiles = times?.length;

  const handleRangeChange = (val: number) => {
    clearPlaybackInterval();
    setIsPlaying(false);
    setSelectedHourIndex(val);
  };

  const togglePlay = () => {
    if (isPlaying) {
      clearPlaybackInterval();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };
  useEffect(() => {
    setMapTime(times[selectedHourIndex] as ISODateString);
  }, [selectedHourIndex]);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setSelectedHourIndex((prevIndex) => {
          if (prevIndex < noApiTiles - 1) {
            return prevIndex + 1;
          } else {
            clearPlaybackInterval();
            setIsPlaying(false);
            return prevIndex;
          }
        });
      }, 1500);
    } else {
      clearPlaybackInterval();
    }

    return clearPlaybackInterval;
  }, [isPlaying, noApiTiles]);

  return (
    <div className="absolute bottom-[50px] md:bottom-[26px] left-1/2 -translate-x-1/2 w-fit">
      <div
        className="w-[calc(100vw-24px)] sm:w-[464px] px-[17px] py-[14px] flex flex-col border-2 border-[rgba(255,255,255,0.2)] rounded-[20px] 
		bg-[rgba(255,255,255,0.1)] bg-gradient-to-r from-[rgba(214,244,248,0))] to-[rgba(178,230,237,0.12)] backdrop-blur-md blur-shadow-2"
      >
        <div className="text-right">
          <p className="text-white text-sm">
            {new Date(mapTime as string).toLocaleDateString("en", {
              weekday: "long",
            })}{" "}
            {new Date(mapTime as string).toLocaleTimeString("en", {
              hour: "numeric",
              minute: "numeric",
            })}
          </p>
        </div>
        <div className="flex gap-[6px]">
          <button type="button" className="w-fit" onClick={togglePlay}>
            {!isPlaying ? <Play color="#FFFFFF" /> : <Pause />}
          </button>
          <div className="playbar w-full flex items-center relative">
            <div className="w-full flex items-center justify-between">
              {Array(50)
                .fill("")
                .map((bar, idx) => (
                  <div
                    key={idx}
                    className={`w-[2px] h-1.5 rounded-xs ${
                      (idx + 1) * 2 <=
                      ((selectedHourIndex + 1) * 100) / noApiTiles
                        ? "bg-white"
                        : "bg-[rgba(209,209,209,0.69)]"
                    } `}
                    title={bar}
                  ></div>
                ))}
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full flex items-center">
              <input
                ref={mapPlayer}
                type="range"
                min="0"
                max={`${(noApiTiles - 1) | 1}`}
                value={selectedHourIndex}
                onChange={(e) => handleRangeChange(Number(e.target.value))}
                className="w-full opacity-0 cursor-pointer"
                title={"title"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
