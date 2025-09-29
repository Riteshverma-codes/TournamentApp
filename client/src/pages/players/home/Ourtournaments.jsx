import React from 'react'

const Ourtournaments = () => {
    return (
        <>
            <div className='w-full h-10 shadow-[0_-60px_30px_34px_#000000cc]  opacity-95 '>
            </div>

            <div className='w-full px-5 mb-5'>
                <h2 className='text-3xl font-extrabold'>Tournaments for you</h2>

                <div className='flex flex-wrap gap-5 mt-7'>
                    <div className='space-y-2 w-90 h-full cursor-pointer'>
                        <div className='w-full h-52 overflow-hidden rounded-2xl'>
                            <img src="/freefire-btl.jpeg" alt="tournament image" className='object-cover hover:scale-105 transition ease-in duration-200' />
                        </div>
                        <div className='flex items-center space-x-2 mt-3'>
                            <div className="w-12 h-12 rounded-3xl overflow-hidden bg-gray-700"> <img src="/sigmacat.webp" /></div>
                            <div>
                                <span className='text-[#91A7D4] font-semibold text-[0.8em] uppercase'>Today, 21:30</span>
                                <h5 className='font-semibold -mt-1'>Quetzali Lakes Small 1vs1</h5>
                                <span className='text-[#91A7D4] font-semibold text-[0.8em] uppercase -mt-0.5 block'>1vs1 : 8 slots</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Ourtournaments