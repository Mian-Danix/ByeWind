import { FaBehanceSquare, FaFacebookMessenger, FaUser } from "react-icons/fa";
import { IoFlowerOutline, IoLogoFigma, IoLogoGithub, IoLogoIonic, IoLogoSlack } from "react-icons/io5";
import { TfiDropboxAlt, TfiMicrosoftAlt } from "react-icons/tfi";
import type { ReactNode } from "react"; // ✅ type-only import
import { SiAntdesign } from "react-icons/si";
import { FaBasketball } from "react-icons/fa6";
import { PiChatTeardropLight } from "react-icons/pi";

interface Project {
    title: string;
    dueDate: string;
    icon: ReactNode;
    color: string;
    progress: number; // percentage
    completed: number;
    total: number;
    status: string;
}

const projects: Project[] = [
    {
        title: "snowUI",
        dueDate: "Nov 10, 2022",
        icon: <IoFlowerOutline className="md:text-[3vw] text-2xl text-[#7b9cf5]" />,
        color: "#7b9cf5",
        progress: 75,
        completed: 39,
        total: 46,
        status: "In Progress"
    },
    {
        title: "Coffee Detail Page",
        dueDate: "Nov 10, 2022",
        icon: <TfiMicrosoftAlt className="md:text-[3vw] text-2xl text-[#6db79d]" />,
        color: "#6db79d",
        progress: 100,
        completed: 56,
        total: 56,
        status: "Completed"

    },
    {
        title: "Drinking bottle graphics",
        dueDate: "Nov 10, 2022",
        icon: <FaBehanceSquare className="md:text-[3vw] text-2xl text-[#b340dc] rounded-2xl" />,
        color: "#b340dc",
        progress: 45,
        completed: 16,
        total: 65,
        status: "Rejected"

    },
    {
        title: "Company logo design",
        dueDate: "Nov 10, 2022",
        icon: <TfiDropboxAlt className="md:text-[3vw] text-2xl text-[#feb0a5]" />,
        color: "#6db79d",
        progress: 100,
        completed: 20,
        total: 20,
        status: "Completed"

    },
    {
        title: "landing Page design",
        dueDate: "Nov 10, 2022",
        icon: <SiAntdesign className="md:text-[3vw] text-2xl text-[#6db79d]" />,
        color: "#6db79d",
        progress: 36,
        completed: 5,
        total: 23,
        status: "pending"

    },
    {
        title: "Product page redesign",
        dueDate: "Nov 10, 2022",
        icon: <FaBasketball className="md:text-[3vw] text-2xl text-[#f26798]" />,
        color: "#7b9cf5",
        progress: 38,
        completed: 12,
        total: 49,
        status: "In Progress"

    },
    {
        title: "Coffee Detail Page",
        dueDate: "Nov 10, 2022",
        icon: <FaFacebookMessenger className="md:text-[3vw] text-2xl text-[#d744b6]" />,
        color: "#d744b6",
        progress: 68,
        completed: 8,
        total: 12,
        status: "Rejected"

    },
    {
        title: "Aviasales App",
        dueDate: "Nov 10, 2022",
        icon: <PiChatTeardropLight className="md:text-[3vw] text-2xl text-[#58dbfc]" />,
        color: "#58dbfc",
        progress: 100,
        completed: 17,
        total: 20,
        status: "In Progress"

    },
    {
        title: "Finance Dispatch",
        dueDate: "Nov 10, 2022",
        icon: <IoLogoSlack className="md:text-[3vw] text-2xl text-[#ecb22e]" />,
        color: "#ecb22e",
        progress: 17,
        completed: 2,
        total: 19,
        status: "Pending"

    },
    {
        title: "Atica Banking",
        dueDate: "Nov 10, 2022",
        icon: <IoLogoGithub className="md:text-[3vw] text-2xl text-black" />,
        color: "black",
        progress: 66,
        completed: 35,
        total: 49,
        status: "In Progress"

    },
    {
        title: "Coffee Detail Page",
        dueDate: "Nov 10, 2022",
        icon: <IoLogoIonic className="md:text-[3vw] text-2xl text-[#6db79d]" />,
        color: "#6db79d",
        progress: 66,
        completed: 35,
        total: 49,
        status: "Rejected"

    },
    {
        title: "Fitness App",
        dueDate: "Nov 10, 2022",
        icon: <IoLogoFigma className="md:text-[3vw] text-2xl text-[#f25022]" />,
        color: "#f25022",
        progress: 45,
        completed: 20,
        total: 48,
        status: "In Progress"

    },
];

const Boxes = () => {
    return (
        <section className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-[1.25vw] col-span-3">
            {projects.map((project, index) => (
                <div
                    key={index}
                    className="col-span-1 md:p-[1.25vw] p-4 bg-gray-100 rounded-2xl"
                >
                    <div className="flex items-center justify-between md:my-[.75vw] my-2">
                        <div>
                            <h2 className="md:text-[1.2vw] text-base font-bold">{project.title}</h2>
                            <p className="md:text-[1vw] text-base text-gray-400">
                                Due Date: {project.dueDate}
                            </p>
                        </div>
                        {project.icon}
                    </div>

                    <div className="flex items-center justify-between md:mb-[.75vw] mb-2">
                        <FaUser className="md:text-[2vw] text-base bg-gray-300 md:p-[.4vw] p-1 rounded-full" />
                        <div className="flex items-center justify-between md:gap-[.75vw] gap-2">
                            <div
                                className="md:h-[.75vw] h-2 md:w-[.75vw] w-2 rounded-full"
                                style={{ backgroundColor: project.color }}
                            ></div>
                            <p
                                className="md:text-[1.2vw] text-base"
                                style={{ color: project.color }}
                            >
                                {project.status}
                            </p>
                        </div>
                    </div>

                    <div className="md:h-[.4vw] h-1 w-full rounded-md bg-gray-200">
                        <div
                            className="h-full rounded-md"
                            style={{
                                width: `${project.progress}%`,
                                backgroundColor: project.color,
                            }}
                        ></div>
                    </div>

                    <div className="flex items-center justify-between md:my-[.75vw] my-2 md:text-[1.1vw] text-base">
                        <p>
                            {project.completed} / {project.total}{" "}
                            <span className="text-gray-400">Total Tasks</span>
                        </p>
                        <p>{project.progress}%</p>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Boxes;
