import { useState } from "react"
import { FaRegCalendarAlt } from "react-icons/fa"

const orders = [
    {
        id: "#CM9801",
        user: { name: "Natali Craig", avatar: "https://i.pravatar.cc/40?img=1" },
        project: "Landing Page",
        address: "Meadow Lane Oakland",
        date: "Just now",
        status: { label: "In Progress", color: "text-blue-500" },
    },
    {
        id: "#CM9802",
        user: { name: "Kate Morrison", avatar: "https://i.pravatar.cc/40?img=2" },
        project: "CRM Admin pages",
        address: "Larry San Francisco",
        date: "A minute ago",
        status: { label: "Complete", color: "text-green-500" },
    },
    {
        id: "#CM9803",
        user: { name: "Drew Cano", avatar: "https://i.pravatar.cc/40?img=3" },
        project: "Client Project",
        address: "Bagwell Avenue Ocala",
        date: "1 hour ago",
        status: { label: "Pending", color: "text-sky-400" },
    },
    {
        id: "#CM9802",
        user: { name: "Kate Morrison", avatar: "https://i.pravatar.cc/40?img=2" },
        project: "CRM Admin pages",
        address: "Larry San Francisco",
        date: "A minute ago",
        status: { label: "Complete", color: "text-green-500" },
    },
    {
        id: "#CM9804",
        user: { name: "Orlando Diggs", avatar: "https://i.pravatar.cc/40?img=4" },
        project: "Admin Dashboard",
        address: "Washburn Baton Rouge",
        date: "Yesterday",
        status: { label: "Approved", color: "text-orange-500" },
    },

    {
        id: "#CM9803",
        user: { name: "Drew Cano", avatar: "https://i.pravatar.cc/40?img=3" },
        project: "Client Project",
        address: "Bagwell Avenue Ocala",
        date: "1 hour ago",
        status: { label: "Pending", color: "text-sky-400" },
    },
    {
        id: "#CM9802",
        user: { name: "Kate Morrison", avatar: "https://i.pravatar.cc/40?img=2" },
        project: "CRM Admin pages",
        address: "Larry San Francisco",
        date: "A minute ago",
        status: { label: "Complete", color: "text-green-500" },
    },
    {
        id: "#CM9801",
        user: { name: "Natali Craig", avatar: "https://i.pravatar.cc/40?img=1" },
        project: "Landing Page",
        address: "Meadow Lane Oakland",
        date: "Just now",
        status: { label: "In Progress", color: "text-blue-500" },
    },

]

const OrderTable = () => {
    const [selected, setSelected] = useState<string[]>([])

    const toggleSelect = (id: string) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        )
    }

    return (
        <section className="overflow-x-auto bg-white rounded-lg shadow md:mt-[2vw] mt-8 ">
            <table className="min-w-full md:text-[1vw] text-sm">
                <thead className="border-b text-gray-500 md:text-[1vw] text-base">
                    <tr>
                        <th className="md:px-[.75vw] px-4 md:py-[.75vw] py-2">
                            <input type="checkbox" className="md:text-[1vw] text-base" />
                        </th>
                        <th className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 text-left">Order ID</th>
                        <th className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 text-left">User</th>
                        <th className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 text-left">Project</th>
                        <th className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 text-left">Address</th>
                        <th className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 text-left">Date</th>
                        <th className="md:px-[1.25vw] px-4 md:py-[.75vw] py-2 text-left">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr
                            key={order.id}
                            className={`border-b hover:bg-gray-50 ${selected.includes(order.id) ? "bg-gray-100" : ""
                                }`}
                        >
                            <td className="md:px-[1.25vw] px-4 md:py-[1vw] py-3 md:text-[1vw] text-base" >
                                <input
                                    type="checkbox"
                                    checked={selected.includes(order.id)}
                                    onChange={() => toggleSelect(order.id)}
                                />
                            </td>
                            <td className="md:px-[1vw] px-3 md:py-[.75vw] py-2 font-medium">{order.id}</td>
                            <td className="md:px-[1vw] px-3 md:py-[.75vw] py-2 flex items-center md:gap-[.4vw] gap-2">
                                <img
                                    src={order.user.avatar}
                                    alt={order.user.name}
                                    className="md:w-[2vw] w-8 md:h-[2vw] h-8 rounded-full"
                                />
                                {order.user.name}
                            </td>
                            <td className="md:px-[1vw] px-3 md:py-[.75vw] py-2">{order.project}</td>
                            <td className="md:px-[1vw] px-3 md:py-[.75vw] py-2">{order.address}</td>
                            <td className="md:px-[1vw] px-3  md:py-[.75vw] py-2 flex items-center md:gap-[.4vw] gap-1 text-gray-600">
                                <FaRegCalendarAlt className="text-gray-400 " />
                                {order.date}
                            </td>
                            <td className={`md:px-[1vw] px-3 md:py-[.75vw] py-2 font-medium ${order.status.color}`}>
                                {order.status.label}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default OrderTable
