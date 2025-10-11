import { Button } from '@/components/ui/button'
import React from 'react'

const HomePage = () => {
    return (
        <div className='relative h-50 md:h-full bg-[#171c26a1]'>
            <div className='w-full h-[100%] md:h-[70%] overflow-hidden'>
                <img src="/ff-image.jpeg" alt="free fire image" className='h-full object-cover'  />
            </div>
            <div className='flex w-full justify-between items-center z-30 absolute bottom-1 md:bottom-0  px-6 py-1'>
                <div className='flex items-center space-x-6 '>
                    <div className="md:h-50 w-22 md:w-38 space-y-1.5 mt-2 md:flex-col mb-1 md:mb-5">
                        <img src="/freefire-btl.jpeg" alt="free fire image" className="w-full h-full object-cover rounded-sm hover:scale-105 transition-all duration-400 ease-in-out cursor-pointer" />
                    </div>
                    <div>
                        <h2 className='md:text-5xl font-bold mt-7 text-2xl'>Garena Free Fire</h2>
                    </div>

                </div>
                <div className='flex space-x-4 mt-10'>
                    <Button className="bg-[#2F384C] hidden md:flex h-[48px] w-[180px] text-[1rem] text-white hover:bg-[#242a36] cursor-pointer font-bold">
                        Join Now

                    </Button>
                    <Button className="bg-[#16B2CA] hidden md:flex h-[48px] w-[180px] text-[1rem] text-white hover:bg-[#0b92a7] cursor-pointer font-bold">
                        View Tournament
                    </Button>
                </div>
            </div>
            <div className='shadow-[0_-60px_30px_54px_#171c26cc] hidden md:flex absolute top-[76%] left-0  w-full '></div>
        </div>

    )
}

export default HomePage

