
const TrafficByWebsite = () => {
    const traffic = [
        { name: "Google", bars: 2 },
        { name: "YouTube", bars: 3 },
        { name: "Instagram", bars: 2 },
        { name: "Pinterest", bars: 3 },
        { name: "Facebook", bars: 2 },
        { name: "Twitter", bars: 2 },
    ];

    return (
        <div className="bg-gray-50 md:p-[1.5vw] p-5 rounded-2xl md:col-span-1 col-span-4 w-full shadow-md">
            <h2 className="md:text-[1.2vw] text-lg font-semibold md:mb-[1.25vw] mb-4">Traffic by Website</h2>
            <ul className="md:space-y-[2vw]  space-y-8">
                {traffic.map((item, i) => (
                    <li key={i} className="flex items-center justify-between">
                        <span className="text-gray-800 md:text-[1vw] text-base">{item.name}</span>
                        <div className="flex md:gap-[.4vw] gap-1">
                            {[...Array(3)].map((_, index) => (
                                <div
                                    key={index}
                                    className={`md:h-[.4vw] h-1.5 md:w-[1.25vw] w-4 rounded-full  ${index < item.bars
                                        ? index === 0
                                            ? "bg-black "
                                            : "bg-gray-400"
                                        : "bg-gray-200"
                                        }`}
                                ></div>
                            ))}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TrafficByWebsite;
