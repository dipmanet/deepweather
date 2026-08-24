"use client";

import { modes } from "@/lib/weather/modes";

interface Props {
  variable: string;
  onChange: (variable: string) => void;
}

export default function MapControls({ variable, onChange }: Props) {
  return (
    <div className="absolute left-5 top-5 z-20 rounded-xl bg-white p-3 shadow-lg">
      {(Object.keys(modes) as Array<keyof typeof modes>).map((mode) => (
        <button
          key={mode}
          onClick={() => onChange(modes[mode])}
          className={`block w-full rounded-lg px-4 py-2 text-left ${
            variable === modes[mode]
              ? "bg-black text-white"
              : "hover:bg-gray-100"
          }`}
        >
          {mode}
        </button>
      ))}
    </div>
  );
}
