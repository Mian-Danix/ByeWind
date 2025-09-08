import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const ChartComponent = () => {
    // 🔹 Local data array
    const data = [
        { name: "Completed", value: 45, color: "#7b9cf5" },
        { name: "In Progress", value: 30, color: "#6db79d" },
        { name: "Pending", value: 25, color: "#f6c85f" },
    ];

    return (
        <div className="flex flex-col items-center bg-gray-50 rounded-2xl shadow-md">
            <div className="w-full h-[43vh] md:w-[20vw] md:h-[18vw] ">
                <ResponsiveContainer width="100%" height="80%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            innerRadius="60%"
                            outerRadius="80%"
                            paddingAngle={3}
                            stroke="none"
                            startAngle={180}
                            endAngle={-180}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex flex-col justify-between ">
                {data.map((entry, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between md:text-[1vw] text-sm md:gap-[.75vw] gap-2 text-gray-800"
                    >
                        <div className="flex items-center md:space-x-[.75vw] space-x-2">
                            <span
                                className="md:w-[.75vw] w-2.5 md:h-[.75vw] h-2.5 rounded-full"
                                style={{ backgroundColor: entry.color }}
                            ></span>
                            <span>{entry.name}</span>
                        </div>
                        <span>{entry.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChartComponent;
