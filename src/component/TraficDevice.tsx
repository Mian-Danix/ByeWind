import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts";

const data = [
    { name: "Linux", value: 15000, fill: "#A5B4FC" },
    { name: "Mac", value: 30000, fill: "#A7F3D0" },
    { name: "iOS", value: 22000, fill: "#000000" },
    { name: "Windows", value: 33000, fill: "#93C5FD" },
    { name: "Android", value: 12000, fill: "#9CA3AF" },
    { name: "Other", value: 26000, fill: "#6EE7B7" },
];

const TrafficByDevice = () => {
    return (
        <section className="bg-gray-50 md:p-[1.25vw] p-4 md:col-span-2 col-span-4  rounded-2xl shadow-md w-full md:h-[20vw] h-80">
            <h2 className="md:text-[1vw] text-base font-semibold md:mb-[1.25vw] mb-4">Traffic by Device</h2>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value: number) => `${value / 1000}K`}
                    />
                    <Tooltip formatter={(value: number) => `${value / 1000}K`} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </section>
    );
};

export default TrafficByDevice;
