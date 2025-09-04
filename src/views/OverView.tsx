import { FaArrowTrendUp } from "react-icons/fa6"
import { RiArrowDownWideLine } from "react-icons/ri"
import Sales from "../component/Graph"
import TrafficByDevice from "../component/TraficDevice"
import TrafficByWebsite from "../component/Trafic"
import { MdTrendingDown } from "react-icons/md"
import TrafficByLocation from "../component/TraficByLoaction"

const OverView = () => {
    return (
        <section className=" ">
            <div className="flex items-center justify-between md:pb-[1.75vw] pb-6">
                <h2 className="md:text-[1vw] text-base">OverView</h2>
                <div className="flex items-center md:gap-[.75vw] gap-2">
                    <p className="md:text-[1vw] text-base">Today </p>
                    <RiArrowDownWideLine className="md:text-[1vw] text-base" />
                </div>
            </div>

            <div className="grid grid-cols-4 md:gap-[1.25vw] gap-4  ">
                <div className="bg-[#e3f5ff] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl ">
                    <p className="md:text-[1vw] text-base">Views</p>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">7,265%</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">+11.01</p>
                            <FaArrowTrendUp className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <div className="bg-[#e5ecf6] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl">
                    <p className="md:text-[1vw] text-base">Visits</p>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">3,671</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">-0.03%</p>
                            <MdTrendingDown className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <div className="bg-[#e3f5ff] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl">
                    <p className="md:text-[1vw] text-base">New User</p>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">265</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">+16.03%</p>
                            <FaArrowTrendUp className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <div className="bg-[#e5ecf6] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl">
                    <p className="md:text-[1vw] text-base">Active User</p>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">2,318</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">+6.08%</p>
                            <FaArrowTrendUp className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <Sales />
                <TrafficByWebsite />
                <TrafficByDevice />
                <TrafficByLocation />
            </div>
        </section>
    )
}

export default OverView