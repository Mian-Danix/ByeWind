import { useState } from "react"
import { AiOutlineTeam } from "react-icons/ai"
import { FaIdCard, FaUserAlt } from "react-icons/fa"
import { IoBookOutline, IoIdCardOutline } from "react-icons/io5"
import { PiChartPieSliceFill, PiShoppingBagOpen } from "react-icons/pi"
import { RiArrowRightSLine } from "react-icons/ri"
import { TiBusinessCard, TiFolder, TiMessages } from "react-icons/ti"
import { Link, useLocation } from "react-router-dom"

interface SideBarProps {
    closeSidebar?: () => void
}

const SideBar = ({ closeSidebar }: SideBarProps) => {
    const [showUserProfile, setShowUserProfile] = useState(false)
    const location = useLocation()

    const dashboardItems = [
        { name: "Overview", icon: <PiChartPieSliceFill />, path: "/user/overview" },
        { name: "eCommerce", icon: <PiShoppingBagOpen />, path: "/user/order-list" },
        { name: "Projects", icon: <TiFolder />, path: "/user/projects" },
        { name: "Online Course", icon: <IoBookOutline />, path: "/user/my-projects" },
    ]

    const pageItems = [
        { name: "Account", icon: <FaIdCard />, path: "/user/profile" },
        { name: "Corporate", icon: <AiOutlineTeam />, path: "/user/price" },
        { name: "Blog", icon: <TiBusinessCard />, path: "/user/my-projects" },
        { name: "Social", icon: <TiMessages />, path: "/user/projects" },
    ]

    const userProfileSubmenu = [
        { name: "Overview", path: "/user/overview" },
        { name: "Projects", path: "/user/projects" },
        { name: "Campaigns", path: "/user/my-projects" },
        { name: "Documents", path: "/user/order-list" },
        { name: "Followers", path: "/user/profile" },
    ]

    const linkStyle =
        "flex items-center gap-2 md:gap-[.4vw] md:px-[1.25vw] px-4 md:py-[.4vw] py-2 rounded-lg transition-all duration-300"
    const activeStyle = "bg-gray-200 text-black md:text-[1vw] text-base"
    const hoverStyle = "hover:bg-gray-100 hover:translate-x-1 md:text-[1vw] text-base"

    return (
        <aside className="h-full overflow-y-auto p-3 md:p-[1vw]">
            {/* User */}
            <div className="flex items-center gap-2 md:gap-[.75vw] md:mb-[1vw] mb-6">
                <FaUserAlt className=" text-xl md:text-[1.75vw] bg-gray-200 md:p-[.4vw] p-1 rounded-md" />
                <h1 className="font-semibold text-lg md:text-[1.5vw]">ByeWind</h1>
            </div>

            {/* Favorites */}
            <div className="flex items-center md:gap-[1vw] gap-4 md:mb-[1vw] mb-6">
                <h2 className="cursor-pointer text-gray-400 hover:text-black md:text-[1vw] text-base">Favorites</h2>
                <h2 className="cursor-pointer text-gray-400 hover:text-black md:text-[1vw] text-base">Recently</h2>
            </div>

            {/* Dashboard Section */}
            <p className="text-gray-400 md:text-[1vw] text-sm md:mb-[.4vw] mb-2">Dashboards</p>
            {dashboardItems.map((item) => (
                <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeSidebar}
                    className={`md:text-[1vw] text-base ${linkStyle} ${location.pathname === item.path ? activeStyle : hoverStyle
                        }`}
                >
                    <span>{item.icon}</span>
                    {item.name}
                </Link>
            ))}

            {/* Pages Section */}
            <p className="text-gray-400 md:text-[1vw] text-sm md:mb-[.4vw] mb-2 md:mt-[.4vw] mt-6">Pages</p>

            {/* User Profile Toggle */}
            <div
                className={`md:text-[1vw] text-base ${linkStyle} ${hoverStyle}`}
                onClick={() => setShowUserProfile(!showUserProfile)}
            >
                <RiArrowRightSLine
                    className={`md:text-[1vw] text-base transition-transform ${showUserProfile ? "rotate-90" : "md:text-[1vw] text-base"}`} />
                <IoIdCardOutline className="md:text-[1vw] text-base" />
                <span className="md:text-[1vw] text-base">User Profile</span>
            </div>

            {showUserProfile && (
                <div className="md:ml-[2vw] ml-8 md:mt-[.4vw] mt-2 flex flex-col md:gap-[.4vw] gap-2">
                    {userProfileSubmenu.map((sub) => (
                        <Link
                            key={sub.name}
                            to={sub.path}
                            onClick={closeSidebar}
                            className={`md:px-[.75vw] px-2 md:py-[.4vw] py-1 rounded-lg transition-all  ${location.pathname === sub.path
                                ? "bg-gray-200 text-black md:text-[1vw] text-base"
                                : "hover:bg-gray-100 hover:translate-x-1 md:text-[1vw] text-base"
                                }`}
                        >
                            {sub.name}
                        </Link>
                    ))}
                </div>
            )}

            {/* Other Pages */}
            {pageItems.map((item) => (
                <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeSidebar}
                    className={`md:text-[1vw] text-base ${linkStyle} ${location.pathname === item.path ? activeStyle : hoverStyle
                        }`}
                >
                    <span>{item.icon}</span>
                    {item.name}
                </Link>

            ))}
        </aside>
    )
}

export default SideBar
