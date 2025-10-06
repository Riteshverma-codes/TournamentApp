import { Button } from '@/components/ui/button'
import React from 'react'

const HomePage = () => {
    return (
        <div className='relative h-full bg-[#171c26a1]'>
            <div className='w-full h-[70%] overflow-hidden'>
                <img src="/ff-image.jpeg" alt="free fire image" className='h-full'  />
            </div>
            <div className='flex w-full justify-between items-center z-30 absolute bottom-0  px-6 py-1'>
                <div className='flex items-center space-x-6 '>
                    <div className="h-50 w-38 space-y-1.5 mt-2 md:flex-col mb-5">
                        <img src="/freefire-btl.jpeg" alt="free fire image" className="w-full h-full object-cover rounded-sm hover:scale-105 transition-all duration-400 ease-in-out cursor-pointer" />
                    </div>
                    <div>
                        <h2 className='text-5xl font-bold mt-7'>Garena Free Fire</h2>
                    </div>

                </div>
                <div className='flex space-x-4 mt-10'>
                    <Button className="bg-[#2F384C] h-[48px] w-[180px] text-[1rem] text-white hover:bg-[#242a36] cursor-pointer font-bold">
                        Join Now

                    </Button>
                    <Button className="bg-[#16B2CA]  h-[48px] w-[180px] text-[1rem] text-white hover:bg-[#0b92a7] cursor-pointer font-bold">
                        View Tournament
                    </Button>
                </div>
            </div>
            <div className='shadow-[0_-60px_30px_54px_#171c26cc] absolute top-[76%] left-0  w-full '></div>
        </div>

    )
}

export default HomePage

