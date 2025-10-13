import { useAuth } from '@/context/useAuth';
import React from 'react'
import { FaUser, FaChartBar, FaRupeeSign } from "react-icons/fa";
import { MdMeetingRoom } from "react-icons/md";

const DashboardHome = () => {
    const { allroomDetails ,dbUser} = useAuth()
    const stats = [
        { id: 1, icon: <FaUser className="text-3xl text-blue-600" />, label: "Total Users", value: dbUser.length || 0 },
        { id: 2, icon: <MdMeetingRoom className="text-3xl text-green-600" />, label: "Rooms", value: allroomDetails?.length || 0 },
        { id: 3, icon: <FaChartBar className="text-3xl text-purple-600" />, label: "Active Bookings", value: 16 },
        { id: 4, icon: <FaRupeeSign className="text-3xl text-orange-600" />, label: "Revenue", value: "₹500" },
    ];
    return (
        <>
            <h1 className='text-4xl font-semibold text-white'>Overview</h1>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 p-5">
                {stats.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-4 bg-white rounded-xl p-6"
                    >
                        <div className="p-3 bg-gray-100 rounded-lg">{item.icon}</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900">{item.value}</h3>
                            <p className="text-gray-500 text-sm font-medium">{item.label}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default DashboardHome