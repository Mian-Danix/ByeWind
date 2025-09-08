import React from "react";
import { } from "react-icons/si";
import { } from "react-icons/fa";
import { } from "react-icons/ai";

interface ProjectRowProps {
    title: string;
    members: string;
    budget: string;
    completion: string;
}

const ProjectRow: React.FC<ProjectRowProps> = ({
    title,
    members,
    budget,
    completion,
}) => {
    return (
        <div
            className="grid grid-cols-4 md:grid-cols-5  md:py-[.4vw] py-1 text-[10px] sm:text-sm md:text-base text-black items-center">
            <div className="flex items-center md:text-[1.1vw] md:gap-[.75vw] gap-2 col-span-2">
                <span className="truncate md:text-[1.1vw] text-xs">{title}</span>
            </div>

            <div className="flex md:h-[2vw]">
                <img
                    src={members}
                    alt="members"
                    className="object-contain md:text-[1vw] text-base"
                    onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                    }}
                />
            </div>

            <h2 className="hidden md:block md:text-[1vw] text-base">{budget}</h2>

            <div className="w-[80%]">
                <h2 className="md:text-[1vw] text-xs text-gray-500">{completion}</h2>

            </div>
        </div>
    );
};

const Project: React.FC = () => {
    const projectData: ProjectRowProps[] = [
        {

            title: "Coffee detail page ",
            members: "/Members.png",
            budget: "3hr 20min",
            completion: "In Progress",
        },
        {

            title: "Drinking bottle graphic",
            members: "/Avatars Group 3 (Horizontal).png",
            budget: "12hr 21min",
            completion: "Complete",
        },
        {

            title: "App design and Development",
            members: "/Members.png",
            budget: "78hr 5min",
            completion: "Pending",
        },
        {

            title: "Poster illustation design",
            members: "/Avatars Group 3 (Horizontal).png",
            budget: "26hr 58min",
            completion: "Approved",
        },
        {

            title: "App UI design",
            members: "/Members.png",
            budget: "17hr 22min",
            completion: "Rejected",
        },

    ];

    return (
        <section className="flex flex-col md:grid md:grid-cols-9 col-span-4 md:col-span-3   bg-gray-50 w-full">
            <div className="md:col-span-9 p-4 md:p-[1.24vw] rounded-2xl shadow-md">

                <h2 className="text-black md:text-[1.4vw] text-lg sm:text-xl font-semibold">
                    Tasks
                </h2>

                <div className="md:mt-[.75vw] mt-2 w-full">
                    <div className="grid grid-cols-4 md:grid-cols-5 md:text-[1vw] text-xs   text-gray-300 font-semibold uppercase tracking-wide">
                        <h2 className="col-span-2 text-left ">
                            Title
                        </h2>
                        <h2 className="">Assigned to</h2>
                        <h2 className="hidden md:block ">Time Spend</h2>
                        <h2 className="">Status</h2>
                    </div>
                    <hr className="border-gray-200 " />

                    {projectData.map((proj, i) => (
                        <React.Fragment key={i}>
                            <ProjectRow  {...proj} />
                            {i !== projectData.length - 1 && (
                                <hr className="border-gray-200  md:my-[.4vw] my-1" />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <div className="md:col-span-3 w-full">
            </div>
        </section>
    );
};

export default Project;