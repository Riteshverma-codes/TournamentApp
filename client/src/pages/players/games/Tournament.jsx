import React from 'react'
import { Link } from 'react-router-dom'

const Tournament = () => {
  const id = 123212323;
  return (
    <div className='p-1'>

      {/* Filter match */}
      <div>

      </div>

      {/* ongoing tournament application */}
      <div className='w-full flex flex-col gap-2 mt-12'>
        <Link to={`${id}`}>
          <div className='flex space-y-1 w-[100%] items-center hover:bg-[#1F2633] p-1 duration-300'>
            <div className='w-[17%] overflow-hidden'>
              <img src="/becomeplayer.png" alt="free fire tounament banner" className='w-full rounded-lg object-cover hover:scale-105 duration-300' />
            </div>
            <div className='ml-3 space-y-1'>
              <span className=' uppercase text-[#91A7D3] text-[0.8rem] font-bold'>In about 2 hour , 18:00</span>
              <h3 className='font-bold hover:text-[#16B2CA] duration-300'>Solo arena season 1</h3>
              <span className='text-[#91A7D3] flex justify-between w-50 text-[0.8rem] font-bold'>India <li>1V1</li> <li>₹400</li> <li>12 slots</li></span>
              <span className='rounded-3xl bg-[#16B2CA] py-1 px-2 text-[0.7rem] font-semibold'>Open</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Tournament