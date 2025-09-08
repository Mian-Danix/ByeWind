import { IoMdCheckmark } from "react-icons/io"

const ChoosePlane = () => {
    return (
        <section className="bg-[url(/images.jpg)] md:h-[12vw] h-48 bg-fixed bg-center  bg-cover rounded-2xl">
            <div className="flex flex-col items-center md:p-[1.75vw] p-6">
                <h1 className="text-white md:text-[2.2vw] text-4xl font-bold">Choose Your Plan</h1>
                <p className="text-gray-300 md:text-[.6vw] text-[10px] md:mt-[.75vw] mt-2">Simple Pricing.No hidden fees.Advanced features for your business</p>
            </div>
            <div className="flex items-center   justify-center md:text-[1.35vw] text-xl  text-white font-bold ">
                <span className="bg-gray-400 flex items-center  md:gap-[2.25vw] gap-8 md:p-[.4vw] p-1 rounded-xl">
                    <p className=" bg-black md:p-[.4vw] p-1 rounded-md ">Monthly </p>
                    <p className="text-black">Yearly</p>
                </span>
            </div>

            <div className="md:py-[2.25vw] py-12 grid grid-cols-3 md:gap-[1vw] gap-3">

                <div className="bg-[#f5f5f5]  md:p-[1.7vw] p-6 md:mt-[.75vw] mt-2 md:col-span-1 col-span-3 rounded-xl">
                    <p className="md:text-[1.2vw] text-base font-bold">PRO version</p>
                    <h2 className="md:text-[2.5vw] text-5xl font-bold md:py-[1.1vw] py-4">$9.9 <span className="md:text-[1.2vw] text-base text-gray-400">/  month</span></h2>

                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.4vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Single User license</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Component Properties</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Interactive Component</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Light & Dark theme</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">30+ pages example </p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.4vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Life time update</p>
                    </div>
                    <div className="flex items-center justify-center bg-gray-100 md:py-[1vww] py-3">
                        <button className="bg-black text-white md:px-[6vw] px-6 md:py-[.4vw] py-1 rounded-xl hover:bg-gray-800 transition md:text-[1vw] text-base">
                            Choose Plan
                        </button>
                    </div>


                </div>
                <div className="bg-[#f2f5fb]  md:p-[1.7vw] p-6 md:mt-[.75vw] mt-2 md:col-span-1 col-span-3 rounded-xl">
                    <p className="md:text-[1.2vw] text-base font-bold">PRO ENTERPRISE version</p>
                    <h2 className="md:text-[2.5vw] text-5xl font-bold md:py-[1.1vw] py-4">$29.9 <span className="md:text-[1.2vw] text-base text-gray-400">/  month</span></h2>

                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.4vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Unlimited User license</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Component Properties</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Interactive Component</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Light & Dark theme</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">30+ pages example </p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.4vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Life time update</p>
                    </div>
                    <div className="flex items-center justify-center bg-gray-100 md:py-[1vww] py-3">
                        <button className="bg-black text-white md:px-[6vw] px-6 md:py-[.4vw] py-1 rounded-xl hover:bg-gray-800 transition md:text-[1vw] text-base">
                            Choose Plan
                        </button>
                    </div>


                </div>
                <div className="bg-[#e5ecf6]  md:p-[1.7vw] p-6 md:mt-[.75vw] mt-2 md:col-span-1 col-span-3 rounded-xl">
                    <p className="md:text-[1.2vw] text-base font-bold">PRO TEAM version</p>
                    <h2 className="md:text-[2.5vw] text-5xl font-bold md:py-[1.1vw] py-4">$19.9 <span className="md:text-[1.2vw] text-base text-gray-400">/  month</span></h2>

                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.4vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Up to 6 User license</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Component Properties</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Interactive Component</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Light & Dark theme</p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.45vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">30+ pages example </p>
                    </div>
                    <div className="flex items-center md:gap-[.4vw] gap-1 md:py-[.4vw] py-1">
                        <IoMdCheckmark className="md:text-[1.35vw] text-xl" />
                        <p className="md:text-[1.2vw] text-base">Life time update</p>
                    </div>
                    <div className="flex items-center justify-center  md:py-[1vww] py-3">
                        <button className="bg-black text-white md:px-[6vw] px-6 md:py-[.4vw] py-1 rounded-xl hover:bg-gray-800 transition md:text-[1vw] text-base">
                            Choose Plan
                        </button>
                    </div>


                </div>
            </div>

        </section>
    )
}

export default ChoosePlane