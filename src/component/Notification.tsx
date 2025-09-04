import { useEffect, useState } from "react"
import { CgData } from "react-icons/cg"
import { GoBug } from "react-icons/go"
import { RiUser6Line } from "react-icons/ri"

interface NotificationProps {
    onClose: () => void
}

const Notification = ({ onClose }: NotificationProps) => {
    const [animate, setAnimate] = useState(false)

    useEffect(() => {
        // Start animation after mounting
        setAnimate(true)
    }, [])

    const handleClose = () => {
        setAnimate(false)
        // Delay unmount until animation ends
        setTimeout(onClose, 300)
    }

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${animate ? "opacity-100" : "opacity-0"
                    }`}
                onClick={handleClose}
            />

            {/* Slide-in panel */}
            <section
                className={`fixed top-0 right-0 h-screen w-[20vw] bg-white shadow-xl 
        transform transition-transform duration-300 ease-in-out 
        ${animate ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex justify-between items-center md:p-[1.25vw] p-4 border-b border-white/20">
                    <h2 className="text-black md:text-[1.2vw] text-lg  font-semibold">Notifications</h2>
                    <button
                        className="text-black font-bold md:text-[1.2vw] text-lg hover:scale-110 transition"
                        onClick={handleClose}
                    >
                        ×
                    </button>
                </div>

                <div className="md:p-[1.25vw] p-4 md:text-[1vw] text-base text-black">
                    <p>This is your notification panel content.</p>

                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <GoBug className="shrink-0 md:text-[1.5vw] text-base text-black bg-[#e3f5ff] md:p-[.2vw] p-1 rounded-md" />

                        {/* Text wrapper */}
                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">You fixed a bug.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">Just Now</p>
                        </div>
                    </div>
                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <RiUser6Line className="shrink-0 md:text-[1.5vw] text-base text-black bg-[#e3f5ff] md:p-[.2vw] p-1 rounded-md" />

                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">New user registered.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">59 minutes ago</p>
                        </div>
                    </div>
                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <GoBug className="shrink-0 md:text-[1.5vw] text-base text-black bg-[#e3f5ff] md:p-[.2vw] p-1 rounded-md" />

                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">You fixed a bug.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">12 hours ago</p>
                        </div>
                    </div>

                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <CgData className="shrink-0 md:text-[1.5vw] text-base text-black bg-[#e3f5ff] md:p-[.2vw] p-1 rounded-md" />

                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">Andi Lane subscribe to you.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">Today, 11:59 AM</p>
                        </div>
                    </div>
                </div>

                <div className="md:p-[1.25vw] p-4 md:text-[1.25vw] text- text-black">
                    <p>Actives</p>

                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <img src="/style.jpg" alt="" className="rounded-full w-8 h-8" />

                        {/* Text wrapper */}
                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">Changed the style.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">Just Now</p>
                        </div>
                    </div>
                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <img src="/version.jpg" alt="" className="rounded-full w-8 h-8" />

                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">Released a new version.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">59 minutes ago</p>
                        </div>
                    </div>
                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <img src="/bug.jpg" alt="" className="rounded-full w-8 h-8" />

                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">Submitted a bug.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">12 hours ago</p>
                        </div>
                    </div>

                    <div className="md:text-[1.2vw] text-xl flex items-center md:gap-[.75vw] gap-2 md:py-[.2vw] py-2">
                        <img src="/modifi.jpg" alt="" className="rounded-full w-8 h-8" />

                        <div className="flex flex-col">
                            <h2 className="text-base md:text-[1.1vw] text-black">Modified A data in Page X.</h2>
                            <p className="text-gray-400 text-sm md:text-[.9vw]">Today, 11:59 AM</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Notification
