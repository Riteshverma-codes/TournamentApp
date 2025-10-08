import OVButton from '@/components/OVButton';
import { useAuth } from '@/context/useAuth'
import formatDateTime from '@/lib/FormatDate';
import React from 'react'
import { Link } from 'react-router-dom';

const Overview = ({ onClick }) => {

  const { allroomDetails } = useAuth();

  // full data details
  const singleRoom = allroomDetails.slice(0, 1);

  // top single data
  const threeRoom = allroomDetails.slice(0, 3)


  return (
    <div className='p-1'>
      <h2 className='font-semibold text-2xl mb-5'>Recommended tournament</h2>

      {/* main big image of tournament */}
      {
        singleRoom.map((item) => (
          <Link to={item._id} key={item._id}>
            <div className='flex space-x-7 items-center'>
              <div className='w-[50%] h-[60vh] overflow-hidden'>
                <img src={item.bannerURL || "/becomeplayer.png"} alt="free fire tounament banner" className='w-full rounded-lg h-full object-cover hover:scale-105 duration-300' />
              </div>
              <div className='w-[50%]'>
                <span className=' uppercase text-[#91A7D3]'>{formatDateTime(item.matchtime)}</span>
                <h3 className=' text-2xl mt-1 mb-1 font-bold hover:text-[#16B2CA] duration-300'>{item.roomname}</h3>
                <span className='text-[#91A7D3] flex justify-between w-57'>India <li>{item.playersize}</li> <li>₹ {item.winprice}</li> <li>{item.slots} slots</li></span>
              </div>
            </div>
          </Link>
        ))
      }

      {/* ongoing tournament application */}
      <div className='w-full flex md:flex-row flex-col gap-9 mt-12'>
        {
          threeRoom.map((items) => (
            <div className='flex flex-col space-y-1 w-[30%]' key={items._id}>
              <Link to={items._id} >
                <div className='w-[100%] h-[200px] overflow-hidden'>
                  <img src={items.bannerURL || "/becomeplayer.png"} alt="free fire tounament banner" className='w-full rounded-lg h-full object-cover hover:scale-105 duration-300' />
                </div>
                <div className='w-full'>
                  <span className=' uppercase text-[#91A7D3] text-[0.8rem] font-bold'>{formatDateTime(items.matchtime)}</span>
                  <h3 className='font-bold hover:text-[#16B2CA] duration-300'>{items.roomname}</h3>
                  <span className='text-[#91A7D3] flex justify-between w-50 text-[0.8rem] font-bold'>India <li>{items.playersize}</li> <li>₹ {items.winprice}</li> <li>{items.slots} slots</li></span>
                </div>
              </Link>
            </div>
          ))
        }
      </div>

      <div className='flex justify-center mt-5' >
        <span onClick={onClick}>
          <OVButton />
        </span>
      </div>
    </div>
  )
}

export default Overview