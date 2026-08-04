export default function WeatherLegend() {
	return (
		<div className="absolute bottom-24 left-5 z-20 rounded-xl bg-white p-4 shadow-lg">
			<div className="mb-2 text-sm font-semibold">Temperature</div>

			<div
				className="h-3 w-64 rounded"
				style={{
					background:
						"linear-gradient(to right, #313695, #74add1, #ffffbf, #fdae61, #f46d43, #a50026)",
				}}
			/>

			<div className="mt-1 flex justify-between text-xs">
				<span>-30°C</span>
				<span>0°C</span>
				<span>20°C</span>
				<span>40°C</span>
			</div>
		</div>
	);
}
