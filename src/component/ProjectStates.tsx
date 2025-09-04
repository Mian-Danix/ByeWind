import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

const data = [
    { name: "United States", value: 52.1, color: "#000000" },
    { name: "Canada", value: 22.8, color: "#93C5FD" },
    { name: "Mexico", value: 13.9, color: "#6EE7B7" },
    { name: "Other", value: 11.2, color: "#9CA3AF" },
];

const ProjectStates = () => {
    return (
        <div className="bg-gray-50 md:p-[1.25vw] p-4 md:col-span-2 col-span-4 rounded-2xl w-full md:h-[20vw] h-80 shadow-md">
            <h2 className="md:text-[1vw] text-base font-semibold md:mb-[1.7vw] mb-6">
                Traffic by Location
            </h2>

            <div className="flex items-center justify-between h-full">
                <ResponsiveContainer width="50%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={3}
                            stroke="none"
                            startAngle={180}   // 👈 vertical orientation
                            endAngle={-180}    // 👈 ensures full donut drawn top→bottom
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                <div className="flex flex-col md:space-y-[1vw] space-y-3 w-1/2">
                    {data.map((entry, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between md:text-[1vw] text-sm text-gray-800"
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
        </div>
    );
};

export default ProjectStates;
