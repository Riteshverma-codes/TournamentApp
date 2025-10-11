import OVButton from '@/components/OVButton';
import { useAuth } from '@/context/useAuth';
import formatDateTime from '@/lib/FormatDate';
import React from 'react'
import { Link } from 'react-router-dom';

const Ourtournaments = () => {

    const { allroomDetails } = useAuth();

    // full data details
    const threeRoom = allroomDetails.slice(0, 3);
    return (
        <>
            <div className='w-full h-10 shadow-[0_-60px_30px_34px_#000000cc]  opacity-95 '>
            </div>

            <div className='w-full md:px-5 px-2 mb-5'>
                <div className='flex justify-between'>
                    <h2 className='md:text-3xl text-[1.2em] font-extrabold'>Tournaments for you</h2>
                    <Link to="/game">
                        <OVButton />
                    </Link>
                </div>

                <div className='flex flex-wrap gap-5 mt-7'>
                    {
                        threeRoom.map((item) => (
                            <Link to={`game/${item._id}`} key={item._id}>
                                <div className='space-y-2 w-90 h-full cursor-pointer'>
                                    <div className='w-full h-52 overflow-hidden rounded-2xl'>
                                        <img src={item.bannerURL || "/freefire-btl.jpeg"} alt="tournament image" className='object-cover h-full w-full hover:scale-105 transition ease-in duration-200' />
                                    </div>
                                    <div className='flex items-center space-x-2 mt-3'>
                                        <div className="w-12 h-12 rounded-3xl overflow-hidden bg-gray-700"> <img src="/sigmacat.webp" /></div>
                                        <div>
                                            <span className='text-[#91A7D4] font-semibold text-[0.8em] uppercase'>{formatDateTime(item.matchtime)}</span>
                                            <h5 className='font-semibold -mt-1 capitalize'>{item.roomname}</h5>
                                            <span className='text-[#91A7D4] pl-3 font-semibold text-[0.8em] flex gap-6  -mt-0.5 '><li>{item.playersize}</li><li>₹ {item.winprice}</li> <li>{item.slots} slots</li></span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Ourtournaments