"use client";

import TimelineSlider from "@/components/TimelineSlider";
import WeatherLegend from "@/components/WeatherLegend";
import WeatherMap from "@/components/WeatherMap";

export default function Home() {
  return (
    <main className="h-screen w-screen relative">
      <WeatherMap />
      <TimelineSlider />
      <WeatherLegend />
    </main>
  );
}
