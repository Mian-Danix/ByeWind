import { CiSearch } from "react-icons/ci"
import { HiOutlineMenuAlt2 } from "react-icons/hi"
import { PiArrowsDownUpFill } from "react-icons/pi"
import OrderTable from "../component/OrderId"

const OrderList = () => {
    return (
        <section className="">
            <h1 className="md:text-[1.3vw] text-lg">Order List</h1>
            <div className="bg-gray-100 w-[82vw] flex items-center justify-between md:px-[1.25vw] px-4 md:py-[.4vw] py-2 rounded-2xl md:mt-[1vw] mt-3">
                <div className="flex items-center md:gap-[1vw] gap-3">
                    <p className="md:text-[1.45vw] text-2xl">+</p>
                    <HiOutlineMenuAlt2 className="md:text-[1.35vw] text-xl" />
                    <PiArrowsDownUpFill className="md:text-[1.35vw] text-xl" />
                </div>

                <div className="flex items-center bg-white py-[.4vw] px-[1.25vw] rounded-2xl text-gray-500">
                    <CiSearch className="text-[1vw]" />
                    <input
                        type="search"
                        placeholder="Search"
                        className="bg-transparent border-none outline-none px-[1.25vw] w-[8vw] text-[1vw] text-black"
                    />
                </div>
            </div>
            <OrderTable />
        </section>
    )
}

export default OrderList
