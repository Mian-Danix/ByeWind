import { useState } from "react"
import { BiMenu } from "react-icons/bi"
import { CiSearch } from "react-icons/ci"
import { FaBell, FaUserAlt } from "react-icons/fa"
import { FaClockRotateLeft } from "react-icons/fa6"
import { ImBrightnessContrast } from "react-icons/im"
import { MdKeyboardCommandKey } from "react-icons/md"
import { PiSidebar, PiStarDuotone } from "react-icons/pi"
import { RxIdCard } from "react-icons/rx"
import Notification from "./Notification"

interface NavigationProps {
    onMenuClick: () => void
}

const Navigation = ({ onMenuClick }: NavigationProps) => {
    const [showNotification, setShowNotification] = useState(false)

    return (
        <nav className="w-full flex items-center justify-between md:h-[4vw]  px-4 md:px-[1.5vw] bg-white relative">
            {/* Left side (desktop) */}
            <div className="hidden md:flex items-center gap-[1.25vw]">
                <RxIdCard className="text-xl md:text-[1.2vw]" />
                <PiStarDuotone className="text-xl md:text-[1.2vw]" />
                <h2 className="text-gray-400 text-base md:text-[1.1vw]">
                    Dashboards <span className="mx-4 md:mx-[1.25vw]">/</span>
                    <span className="text-black">Default</span>
                </h2>
            </div>

            {/* Mobile: Menu + Title */}
            <div className="flex md:hidden h-full items-center gap-2">


                <FaUserAlt className="text-xl bg-gray-200 p-1 rounded-md" />
                <h1 className="text-xl font-semibold">ByeWind</h1>


            </div>

            {/* Right side (desktop only) */}
            <div className="hidden md:flex items-center gap-[1vw]">
                {/* Search */}
                <div className="flex items-center bg-gray-100 py-[.4vw] px-[1.25vw] rounded-2xl text-gray-500">
                    <CiSearch className="text-[1vw]" />
                    <input
                        type="search"
                        placeholder="Search"
                        className="bg-transparent border-none outline-none px-[1.25vw] w-[8vw] text-[1vw]"
                    />
                    <MdKeyboardCommandKey className="md:text-[1vw] text-base" />
                </div>

                <ImBrightnessContrast className="cursor-pointer text-[1vw]" />
                <FaClockRotateLeft className="cursor-pointer text-[1vw]" />

                {/* Notifications */}
                <FaBell
                    className="cursor-pointer hover:scale-110 transition text-[1vw]"
                    onClick={() => setShowNotification(true)}
                />

                <PiSidebar className="cursor-pointer text-[1vw]" />
            </div>

            {/* Notification Panel */}
            {showNotification && (
                <Notification onClose={() => setShowNotification(false)} />
            )}
            <BiMenu
                className="text-2xl cursor-pointer block md:hidden"
                onClick={onMenuClick}
            />
        </nav>
    )
}

export default Navigation
