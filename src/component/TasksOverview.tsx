import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts";

import type { TooltipProps } from "recharts";
import type {
    NameType,
    ValueType,
} from "recharts/types/component/DefaultTooltipContent";

type DataItem = {
    name: string;
    value: number;
    color: string;
};

const data: DataItem[] = [
    { name: "Jan", value: 15000, color: "#A5B4FC" },
    { name: "Feb", value: 30000, color: "#A7F3D0" },
    { name: "Mar", value: 22000, color: "#000000" },
    { name: "Apr", value: 34000, color: "#93C5FD" },
    { name: "May", value: 12000, color: "#9CA3AF" },
    { name: "Jun", value: 26000, color: "#6EE7B7" },
    { name: "Jul", value: 15000, color: "#A5B4FC" },
    { name: "Aug", value: 26598, color: "#A7F3D0" },
    { name: "Sep", value: 22000, color: "#000000" },
    { name: "Oct", value: 33000, color: "#93C5FD" },
    { name: "Nov", value: 12000, color: "#9CA3AF" },
    { name: "Dec", value: 25000, color: "#6EE7B7" },
];

type CustomTooltipProps = TooltipProps<ValueType, NameType> & {
    payload?: { value: number }[];
};

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-black text-white md:text-[1vw] text-xs md:px-[.75vw] px-2 md:py-[.4vw] py-1 rounded">
                {payload[0].value.toLocaleString()}
            </div>
        );
    }
    return null;
};

const TasksOverview = () => {
    return (
        <div className="bg-gray-50 md:p-[1.7vw] p-6 col-span-4 rounded-2xl shadow-sm w-full md:h-[22vw] h-90">
            <h2 className="md:text-[1vw] text-base font-semibold md:mb-[1.25vw] mb-4">Tasks Overview</h2>

            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barSize={40}>
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                        tickFormatter={(value) => `${value / 1000}K`}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TasksOverview;
