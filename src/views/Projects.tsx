import { CiBatteryCharging } from "react-icons/ci"
import { FaArrowTrendUp } from "react-icons/fa6"
import { IoFolderOpenOutline, IoPeopleOutline } from "react-icons/io5"
import { MdTrendingDown } from "react-icons/md"
import { TfiMenuAlt } from "react-icons/tfi"
import Tasks from "../component/Tasks"
import TasksOverview from "../component/TasksOverview"
import ChartComponent from "../component/ProjectStatus"

const Projects = () => {
    return (
        <section >
            <div className="flex items-center justify-between md:pb-[1.75vw] pb-6 ">
                <h2 className="md:text-[1vw] text-base">Projects</h2>
            </div>

            <div className="grid grid-cols-4 md:gap-[1.25vw] gap-4  ">
                <div className="bg-[#e3f5ff] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl ">
                    <div className="flex items-center justify-between">
                        <p className="md:text-[1vw] text-base">Total Projects</p>
                        <IoFolderOpenOutline className="md:text-[1.2vw] text-lg" />
                    </div>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">29</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">+11.01</p>
                            <FaArrowTrendUp className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <div className="bg-[#e5ecf6] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl">
                    <div className="flex items-center justify-between">
                        <p className="md:text-[1vw] text-base">Total Tasks</p>
                        <TfiMenuAlt className="md:text-[1.2vw] text-lg" />
                    </div>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">3,671</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">-715%</p>
                            <MdTrendingDown className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <div className="bg-[#e3f5ff] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl">
                    <div className="flex items-center justify-between">
                        <p className="md:text-[1vw] text-base">Members</p>
                        <IoPeopleOutline className="md:text-[1.2vw] text-lg" />
                    </div>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">265</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">+16.03%</p>
                            <FaArrowTrendUp className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>
                <div className="bg-[#e5ecf6] md:p-[.75vw] p-2 md:px-[1.7vw] px-6 md:col-span-1 col-span-2 rounded-xl">
                    <div className="flex items-center justify-between">
                        <p className="md:text-[1vw] text-base">Productivity</p>
                        <CiBatteryCharging className="md:text-[1.2vw] text-lg" />
                    </div>
                    <div className="flex items-center justify-between md:py-[.75vw] py-2">
                        <h2 className="md:text-[1.45vw] text-2xl">2,318</h2>
                        <div className="flex items-center md:gap-[.4vw] gap-1">
                            <p className="md:text-[1.2vw] text-lg">+6.08%</p>
                            <FaArrowTrendUp className="md:text-[1.25vw] text-base" />
                        </div>

                    </div>
                </div>

            </div>
            <div className="grid grid-cols-4 md:gap-[1.25vw] gap-4 pt-[1.25vw]">
                <ChartComponent />
                <Tasks />
                <TasksOverview />
            </div>
        </section>
    )
}

export default Projects