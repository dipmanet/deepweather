import { DataContext } from "@/lib/Store/DataContext";
import { LegendListTemp } from "@/lib/weather/tempcolors";
import { useContext } from "react";

export default function WeatherLegend() {
  const { mapMode } = useContext(DataContext);
  return (
    <div className="absolute top-5 left-3 w-fit">
      <div
        className=" p-[10px] flex flex-col border-2 border-[rgba(255,255,255,0.2)] rounded-[20px] 
		bg-[rgba(255,255,255,0.1)] bg-gradient-to-r from-[rgba(214,244,248,0)] to-[rgba(178,230,237,0.12)] backdrop-blur-md blur-shadow-2"
      >
        <div className="mt-1.5 flex flex-col justify-between font-mono text-[10px] text-white">
          {LegendListTemp.reverse().map((item) => (
            <div key={item.temperature} className="flex gap-2 items-center">
              <span
                style={{ height: 18, width: 8, backgroundColor: item.color }}
              ></span>
              <span>{item.temperature}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className={` h-3 w-full rounded-full border border-white/20 shadow-inner`}
      />
    </div>
  );
}
