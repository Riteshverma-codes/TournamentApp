import React from 'react'

const Overview = () => {
  return (
    <div className='p-1'>
      <h2 className='font-semibold text-2xl mb-5'>Recommended tournament</h2>

      {/* main big image of tournament */}
      <div className='flex space-x-7 items-center'>
        <div className='w-[50%] h-[60vh] overflow-hidden'>
          <img src="/becomeplayer.png" alt="free fire tounament banner" className='w-full rounded-lg h-full object-cover hover:scale-105 duration-300' />
        </div>
        <div className='w-[50%]'>
          <span className=' uppercase text-[#91A7D3]'>In about 2 hour , 18:00</span>
          <h3 className=' text-2xl mt-1 mb-1 font-bold hover:text-[#16B2CA] duration-300'>Solo arena season 1</h3>
          <span className='text-[#91A7D3] flex justify-between w-42'>India <li>1V1</li> <li>12 slots</li></span>
        </div>
      </div>

      {/* ongoing tournament application */}
      <div className='w-full flex md:flex-row flex-col gap-9 mt-12'>
        <div className='flex flex-col space-y-1 w-[30%]'>
          <div className='w-[100%] h-[66%] overflow-hidden'>
            <img src="/becomeplayer.png" alt="free fire tounament banner" className='w-full rounded-lg h-full object-cover hover:scale-105 duration-300' />
          </div>
          <div className='w-full'>
            <span className=' uppercase text-[#91A7D3] text-[0.8rem] font-bold'>In about 2 hour , 18:00</span>
            <h3 className='font-bold hover:text-[#16B2CA] duration-300'>Solo arena season 1</h3>
            <span className='text-[#91A7D3] flex justify-between w-50 text-[0.8rem] font-bold'>India <li>1V1</li> <li>₹400</li> <li>12 slots</li></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview