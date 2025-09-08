import { AiOutlineMessage } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { FaRegUserCircle, FaUserAlt } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { LuShare2 } from "react-icons/lu";
import { MdKeyboardCommandKey, MdOutlineEmail, MdOutlineLocalPhone } from "react-icons/md";

const Profile = () => {
    return (
        <section className=" grid grid-cols-5 w-full md:gap-[.75vw] gap-2">
            <div className="bg-gray-100 rounded-2xl md:col-span-1 col-span-5  md:p-[1.25vw] p-4">
                <div className="border flex items-center justify-between w-full  md:p-[.4vw] p-1 rounded-2xl text-gray-500">
                    <CiSearch className="md:text-[1.5vw] text-base" />
                    <input
                        type="search"
                        placeholder="Search"
                        className="bg-transparent w-[80%]  md:text-[1vw] text-sm outline-none"
                    />
                    <MdKeyboardCommandKey className="md:text-[1.5vw] text-base" />
                </div>

                <div>
                    <div className=" md:mt-[.75vw] mt-2">
                        <p className="text-gray-400 md:text-[1vw] text-base">A</p>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[1vw] py-3">
                            <img
                                src="/Credits to Unsplash.com (1).png"
                                alt=""
                                className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8"
                            />
                            <p className="md:text-[1vw] text-base">Andi Lane</p>
                        </div>
                    </div>

                    <div className=" md:mt-[.75vw] mt-2">
                        <p className="text-gray-400 md:text-[1vw] text-base">B</p>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[1vw] py-3">
                            <FaUserAlt className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8" />
                            <p className="md:text-[1vw] text-base">ByeWind</p>
                        </div>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[.4vw] py-1">
                            <FaUserAlt className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8" />
                            <p className="md:text-[1vw] text-base">Burce Wayne</p>
                        </div>
                    </div>

                    <div className=" md:mt-[.75vw] mt-2">
                        <p className="text-gray-400 md:text-[1vw] text-base">D</p>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[1vw] py-3">
                            <img
                                src="/mark.png"
                                alt=""
                                className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8"
                            />
                            <p className="md:text-[1vw] text-base">Drew Cano</p>
                        </div>
                    </div>

                    <div className=" md:mt-[.75vw] mt-2">
                        <p className="text-gray-400 md:text-[1vw] text-base">E</p>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[1vw] py-3">
                            <img
                                src="/female.png"
                                alt=""
                                className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8"
                            />
                            <p className="md:text-[1vw] text-base">Emma Smith</p>
                        </div>
                    </div>

                    <div className=" md:mt-[.75vw] mt-2">
                        <p className="text-gray-400 md:text-[1vw] text-base">J</p>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[1vw] py-3">
                            <img
                                src="/micheal.png"
                                alt=""
                                className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8"
                            />
                            <p className="md:text-[1vw] text-base">John Smith</p>
                        </div>
                    </div>

                    <div className=" md:mt-[.75vw] mt-2">
                        <p className="text-gray-400 md:text-[1vw] text-base">K</p>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[1vw] py-3">
                            <img
                                src="/style.jpg"
                                alt=""
                                className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8"
                            />
                            <p className="md:text-[1vw] text-base">Kate Morrison</p>
                        </div>
                        <div className="flex items-center md:gap-[.75vw] gap-2 md:py-[.4vw] py-1">
                            <img
                                src="/Credits to Unsplash.com.png"
                                alt=""
                                className="rounded-full md:w-[2.25vw] w-8 md:h-[2.25vw] h-8"
                            />                        <p className="md:text-[1vw] text-base">Koray Okumus</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="md:col-span-4 col-span-5  ">
                <div className="bg-gray-100 rounded-2xl md:p-[1.25vw] p-4 md:mb-[.75vw] mb-2">
                    <div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 md:gap-[.75vw]">
                                <img
                                    src="/modifi.jpg"
                                    alt="Profile"
                                    className="md:h-[2.7vw] md:w-[2.7vw] h-10 w-10 rounded-full"
                                />
                                <h2 className="md:text-[1.2vw] text-base font-medium">ByeWind</h2>
                            </div>

                            <div className="flex items-center md:gap-[1vw] gap-3">
                                <LuShare2 className="md:text-[1.3vw] text-lg cursor-pointer" />

                                <div className="flex items-center md:gap-[.75vw] gap-2 md:px-[.75vw] px-2 md:py-[.4vw] py-1 rounded-2xl bg-black text-white cursor-pointer">
                                    <AiOutlineMessage className="md:text-[1.3vw] text-lg" />
                                    <h2 className="md:text-[1vw] text-xs">Message</h2>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center md:gap-[1vw] gap-2">
                            <div className="md:py-[1.2vw] py-3 flex items-center md:gap-[.4vw] gap-1 text-gray-400">
                                <FaRegUserCircle className="text-xs md:text-[1vw] " />
                                <p className="text-xs md:text-[1vw] ">Developer</p>
                            </div>
                            <div className="md:py-[1.2vw] py-3 flex items-center md:gap-[.4vw] gap-1 text-gray-400">
                                <IoLocationOutline className="text-xs md:text-[1vw] " />
                                <p className="text-xs md:text-[1vw] ">SF , Bay Area</p>
                            </div>
                            <div className="md:py-[1.2vw] py-3 flex items-center md:gap-[.4vw] gap-1 text-gray-400">
                                <MdOutlineEmail className="text-xs md:text-[1vw] " />
                                <p className="text-xs md:text-[1vw] ">byewind@gmail.com</p>
                            </div>
                            <div className="md:py-[1.2vw] py-3 flex items-center md:gap-[.4vw] gap-1 text-gray-400">
                                <MdOutlineLocalPhone className="text-xs md:text-[1vw] " />
                                <p className="text-xs md:text-[1vw] ">+92 3166308476</p>
                            </div>
                        </div>

                        <div className="flex items-center md:gap-[1.75vw] gap-6 ">
                            <div >
                                <p className="md:text-[1vw] text-xs">Projects</p>
                                <p className="md:text-[1.25vw] text-base font-bold">75</p>
                            </div>
                            <div className="border-x md:px-[1.75vw] px-6">
                                <p className="md:text-[1vw] text-xs">Working Groups</p>
                                <p className="md:text-[1.25vw] text-base font-bold">23</p>
                            </div>
                            <div>
                                <p className="md:text-[1vw] text-xs">Likes</p>
                                <p className="md:text-[1.25vw] text-base font-bold">1,123</p>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="bg-gray-100 rounded-2xl md:p-[1.25vw] p-4">
                    <div className="flex items-center justify-between font-semibold">
                        <p className="md:text-[1.2vw] text-base font-medium"> His Schedule</p>
                        <p className="md:text-[1.2vw] text-base"> {"< "} 15 Feb {">"} <span className="md:text-[1.2vw] text-base md:py-[.4vw] py-1 md:px-[.75vw] px-2 bg-gray-300 rounded-md">Today</span></p>
                    </div>

                    <table className="w-full text-center md:mt-[1.2vw] mt-3 ">
                        <thead className="md:text-[1vw] text-xs">
                            <tr >
                                <td></td>
                                <td className="border-x-red-500 border-x ">Mo 12</td>
                                <td className="border-x-red-500 border-x ">Tu 13</td>
                                <td className="border-x-red-500 border-x ">We 14</td>
                                <td className="border-x-red-500 border-x ">Th 15</td>
                                <td className="border-x-red-500 border-x ">Fr 16</td>
                                <td className="border-x-red-500 border-x ">St 17</td>
                                <td>Su 18</td>
                            </tr>

                        </thead>
                        <tbody className="text-center md:text-[1vw] text-base">
                            <tr>
                                <td className="w-[10%] md:text-[1vw] text-xs">8 am</td>
                                <td
                                    rowSpan={3}
                                    className="border-x border-x-black-500 bg-gray-200 rounded  h-full w-[10%] align-top"
                                >
                                    <h2>Cloud project meeting</h2>
                                    <span className="text-gray-600">8:00 - 10:00</span>
                                </td>
                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td></td>
                            </tr>

                            <tr>
                                <td>9 am</td>
                                <td
                                    rowSpan={2}
                                    className="border-x border-x-black-500 bg-gray-200 h-full w-[10%] align-top"
                                >
                                    <h2>Test the prototype</h2>
                                    <span className="text-gray-600">8:30 - 10:00</span>
                                </td>
                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td
                                    rowSpan={2}
                                    className="border-x border-x-red-500 bg-gray-200 h-full w-[10%] align-top"
                                >
                                    <h2>Requirement Discussion</h2>
                                    <span className="text-gray-600">8:00 - 12:00</span>
                                </td>
                                <td className="border-x border-x-red-500"></td>
                                <td></td>
                            </tr>

                            <tr>
                                <td>10 am</td>

                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td className="border-x border-x-red-500"></td>
                                <td></td>
                            </tr>

                            <tr>
                                <td>11 am</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    rowSpan={2}
                                    className="border-x border-x-red-500 bg-gray-200 h-full w-[10%] align-top"
                                >
                                    <h2>Team Lunch</h2>
                                    <span className="text-gray-600">12:00 - 1:00</span>
                                </td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    rowSpan={3}
                                    className="border-x border-x-red-500 bg-gray-200  h-full w-[10%] align-top"
                                >
                                    <h2>Project kick off</h2>
                                    <span className="text-gray-600">8:00 - 10:00</span>
                                </td>                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>12 pm</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    rowSpan={5}
                                    className="bg-gray-200  h-full w-[10%] align-top"
                                >
                                    <h2>Meeting with john</h2>
                                    <span className="text-gray-600">8:00 - 10:00</span>
                                </td>                             </tr>
                            <tr>
                                <td>1 pm</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>

                            </tr>
                            <tr>
                                <td>2 pm</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    className="border-x border-x-red-500 bg-gray-200 h-full w-[10%] align-top"
                                >
                                    <h2>Meeting with Emma</h2>
                                    <span className="text-gray-600">8:30 - 11:00</span>
                                </td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    className="border-x border-x-red-500 bg-gray-200  h-full w-[10%] align-top"
                                >
                                    <h2>Design feedback</h2>
                                    <span className="text-gray-600">8:30 - 10:30</span>
                                </td>

                            </tr>
                            <tr>
                                <td>3 pm</td>

                                <td
                                    className="border-x border-x-red-500 bg-gray-200  h-full w-[10%] align-top"
                                >
                                    <h2>Test</h2>
                                    <span className="text-gray-600">8:30 - 1:00</span>
                                </td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    className="border-x border-x-red-500 bg-gray-200 h-full w-[10%] align-top"
                                >
                                    <h2>Drew birthday</h2>
                                    <span className="text-gray-600">11:00 - 1:00</span>
                                </td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>

                            </tr>
                            <tr>
                                <td>4 pm</td>

                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td
                                    rowSpan={3}
                                    className="border-x border-x-red-500 bg-gray-200  h-full w-[10%] align-top"
                                >
                                    <h2>Cloud project meeting</h2>
                                    <span className="text-gray-600">8:00 - 10:00</span>
                                </td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>

                            </tr>
                            <tr>
                                <td>5 pm</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td></td>
                            </tr>

                            <tr>
                                <td>6 pm</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>7 pm</td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td className="border-x-red-500 border-x "></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>

                </div>


            </div>

        </section>
    );
};

export default Profile;
