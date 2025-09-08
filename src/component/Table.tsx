import { CiSearch } from "react-icons/ci";
import { FaUserAlt } from "react-icons/fa";
import { MdKeyboardCommandKey } from "react-icons/md";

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
                    oper wala
                </div>
                <div className="bg-gray-100 rounded-2xl md:p-[1.25vw] p-4">
                    <div className="flex items-center justify-between font-semibold">
                        <p className="md:text-[1.2vw] text-base font-medium"> His Schedule</p>
                        <p className="md:text-[1.2vw] text-base"> {"< "} 15 Feb {">"} <span className="md:text-[1.2vw] text-base md:py-[.4vw] py-1 md:px-[.75vw] px-2 bg-gray-300 rounded-md">Today</span></p>
                    </div>
                    <table className="w-full text-center">
                        <thead>
                            <tr>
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
                        <tbody className="text-center">
                            <tr>
                                <td className="w-[10%]">8 am</td>
                                <td
                                    rowSpan={3}
                                    className="border-x border-x-black-500 bg-gray-200  h-full w-[10%] align-top"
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