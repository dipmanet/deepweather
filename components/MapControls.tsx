"use client";

interface Props {
	variable: string;

	onChange: (variable: string) => void;
}

export default function MapControls({ variable, onChange }: Props) {
	return (
		<div className="absolute left-5 top-5 z-20 rounded-xl bg-white p-3 shadow-lg">
			{["temperature", "precipitation", "wind", "clouds", "humidity", "pressure"].map((item) => (
				<button
					key={item}
					onClick={() => onChange(item)}
					className={`block w-full rounded-lg px-4 py-2 text-left ${
						variable === item ? "bg-black text-white" : "hover:bg-gray-100"
					}`}>
					{item}
				</button>
			))}
		</div>
	);
}
