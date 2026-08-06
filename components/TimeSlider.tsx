"use client";

interface TimeSliderProps {
	value: number;
	max: number;
	onChange: (value: number) => void;
}

export default function TimeSlider({ value, max, onChange }: TimeSliderProps) {
	return (
		<div className="absolute bottom-5 left-1/2 z-20 w-[80%] -translate-x-1/2 rounded-xl bg-white p-4 shadow-xl">
			<input
				type="range"
				min={0}
				max={max}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="w-full"
			/>
		</div>
	);
}
