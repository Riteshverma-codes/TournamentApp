import { useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/useAuth'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import formatDateTime from '@/lib/FormatDate'

const FullDetails = () => {
  const { id } = useParams()
  const { user, allroomDetails } = useAuth();

  const room = allroomDetails.find((item) => item._id === id);
  return (
    <>
      <div className='relative h-[60%]  md:h-[80%] bg-[#171c26a1]'>
        <div className="relative w-full h-[60%] md:h-[76%] overflow-hidden flex justify-center items-center">
          {/* blurred background */}
          <img
            src={room.bannerURL || "/ff-image.jpeg"}
            alt="ff image "
            className="absolute w-full h-full object-cover blur-lg opacity-40"
          />
          {/* main image */}
          <img
            src={room.bannerURL || "/ff-image.jpeg"}
            alt="free fire image"
            className="relative w-auto h-full object-contain transition-all duration-500 ease-in-out"
          />
        </div>

        <div className='flex w-full justify-between z-30 absolute md:bottom-6 px-6'>
          <div className='flex space-x-6 flex-col md:space-y-3 space-y-2'>
            <h2 className='md:text-5xl font-bold mt-7 capitalize'>{room.roomname}</h2>
            <div className='px-5'><li className='font-semibold text-sm md:text-inherit list-none md:list-disc md:ml-0 -ml-4'>{formatDateTime(room.matchtime)}</li></div>
            <div>
              <span className='rounded-3xl w-14 ml-2 text-center bg-[#16B2CA] py-1 px-2 text-[0.7rem] font-semibold' title='The competition is open for registration.'>Open</span>
              <span className='rounded-3xl w-14 ml-2 text-center text-[#95ACDA] bg-[#2F384C] py-1 px-2 text-[0.7rem] font-semibold' title='This competition was created and is hosted directly by a user'>User-hosted</span>
            </div>
          </div>
          <div className='flex space-x-4 mt-10 md:mt-14'>
            <Button className="bg-[#16B2CA]  h-[48px] w-[150px] md:w-[180px] text-[1rem] text-white hover:bg-[#0b92a7] cursor-pointer font-bold">
              Join Tournament
            </Button>
          </div>
        </div>
        <div className='shadow-[0_-60px_30px_54px_#171c26cc] absolute top-[89%] left-0  w-full '></div>

      </div>
      <div className='bg-[#151A27] w-full h-auto pb-3 px-7 py-1'>
        <h2 className='text-2xl font-semibold'>Format</h2>
        <div className='grid grid-cols-1 md:grid-cols-4 w-full gap-4 mt-4'>
          <div className='border-1 border-[#ffffff2c]  h-[120px] rounded hover:scale-102 duration-200 space-y-1 px-4 py-2'>
            <img src="/ff-logo.jpeg" alt="free fire logo" className='w-8 h-8 rounded' />
            <h5 className='font-bold'>Game</h5>
            <h5 className='font-semibold'>Free Fire</h5>
          </div>
          <div className='border-1 border-[#ffffff2c]  h-[120px] rounded hover:scale-102 duration-200 space-y-1 px-4 py-2'>
            <div><svg className="f--icon-large" width="2em" height="2em" viewBox="0 0 24 24" fill="currentColor"><path fill="currentColor" d="M18 3.75h-1.25V3a.75.75 0 0 0-1.5 0v.75h-6.5V3a.75.75 0 0 0-1.5 0v.75H6A3.383 3.383 0 0 0 2.25 7.5V18A3.383 3.383 0 0 0 6 21.75h12A3.383 3.383 0 0 0 21.75 18V7.5A3.383 3.383 0 0 0 18 3.75ZM6 5.25h1.25V6a.75.75 0 0 0 1.5 0v-.75h6.5V6a.75.75 0 0 0 1.5 0v-.75H18c1.577 0 2.25.673 2.25 2.25v.75H3.75V7.5c0-1.577.673-2.25 2.25-2.25Zm12 15H6c-1.577 0-2.25-.673-2.25-2.25V9.75h16.5V18c0 1.577-.673 2.25-2.25 2.25ZM9.02 13a1 1 0 1 1-1.01-1h.01a1 1 0 0 1 1 1Zm4 0a1 1 0 1 1-1.01-1h.01a1 1 0 0 1 1 1Zm4 0a1 1 0 1 1-1.01-1h.01a1 1 0 0 1 1 1Zm-8 4a1 1 0 1 1-1.01-1h.01a1 1 0 0 1 1 1Zm4 0a1 1 0 1 1-1.01-1h.01a1 1 0 0 1 1 1Zm4 0a1 1 0 1 1-1.01-1h.01a1 1 0 0 1 1 1Z"></path></svg></div>
            <h5 className='font-bold'>Start On</h5>
            <h5 className='font-semibold text-[0.9em]'>{formatDateTime(room.matchtime)}</h5>
          </div>
          <div className='border-1 border-[#ffffff2c]  h-[120px] rounded hover:scale-102 duration-200 space-y-1 px-4 py-2'>
            <div><svg className="f--icon-large" width="2em" height="2em" viewBox="0 0 24 24" fill="currentColor"><path fill="currentColor" d="M9.009 10.75a4.25 4.25 0 1 1 4.25-4.25 4.255 4.255 0 0 1-4.25 4.25Zm0-7a2.75 2.75 0 1 0 2.75 2.75 2.752 2.752 0 0 0-2.75-2.75Zm3.991 18H5c-2.42 0-3.753-1.325-3.753-3.731 0-2.662 1.506-5.769 5.75-5.769h4c4.244 0 5.75 3.107 5.75 5.769.003 2.406-1.33 3.731-3.747 3.731Zm-6-8a3.958 3.958 0 0 0-4.25 4.269c0 1.564.674 2.231 2.253 2.231H13c1.579 0 2.253-.667 2.253-2.231A3.958 3.958 0 0 0 11 13.75Zm9.56-2.56a3.415 3.415 0 0 1-2.4-.974.75.75 0 0 1 1.04-1.072 1.923 1.923 0 0 0 1.356.546 1.949 1.949 0 0 0 1.97-1.97 1.973 1.973 0 0 0-1.97-1.97 1.8 1.8 0 0 0-.828.187.75.75 0 0 1-.681-1.337 3.28 3.28 0 0 1 1.513-.35 3.47 3.47 0 1 1 0 6.94Zm3.1 8.56h-.68a.75.75 0 0 1 0-1.5h.68c1.145 0 1.59-.44 1.59-1.57a2.922 2.922 0 0 0-3.14-3.15H16.6a.75.75 0 1 1 0-1.5h1.51a4.364 4.364 0 0 1 4.64 4.65 2.8 2.8 0 0 1-3.09 3.07Z"></path></svg></div>
            <h5 className='font-bold'>Team size</h5>
            <h5 className='font-semibold'>{room.playersize}</h5>
          </div>
          <div className='border-1 border-[#ffffff2c]  h-[120px] rounded hover:scale-102 duration-200 space-y-1 px-4 py-2'>
            <div><svg className="f--icon-large" width="2em" height="2em" viewBox="0 0 512 512" fill="currentColor"><path d="M466.93,285.78V223.6a33,33,0,0,0-33-33H323.58a33,33,0,0,0-33,33v20.09h-30.1V142.79a11,11,0,0,0-11-11H221.42V111.7a33,33,0,0,0-33-33H78.06a33,33,0,0,0-33,33v62.18a33,33,0,0,0,33,33H188.42a33,33,0,0,0,33-33V153.79h17.06V358.21H221.42V338.12a33,33,0,0,0-33-33H78.06a33,33,0,0,0-33,33V400.3a33,33,0,0,0,33,33H188.42a33,33,0,0,0,33-33V380.21h28.06a11,11,0,0,0,11-11V265.69h30.1v20.09a33,33,0,0,0,33,33H433.94A33,33,0,0,0,466.93,285.78ZM199.42,173.88a11,11,0,0,1-11,11H102V100.71h86.44a11,11,0,0,1,11,11Zm0,226.42a11,11,0,0,1-11,11H102V327.13h86.44a11,11,0,0,1,11,11ZM444.93,223.6v62.18a11,11,0,0,1-11,11H344V212.61h90A11,11,0,0,1,444.93,223.6Z"></path></svg></div>
            <h5 className='font-bold'>Win Prize</h5>
            <h5 className='font-semibold'>{room.winprice}</h5>
          </div>
        </div>

        <h2 className='text-2xl font-bold mt-10'>Hosted by</h2>
        <div className='flex flex-col md:flex-row justify-between'>
          <div className='flex gap-3 mt-4'>
            <Avatar className="w-14 h-14 cursor-pointer">
              <AvatarImage src={room.bannerURL || "https://github.com/shadcn.png"} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <p className='font-semibold mt-3'>Owner Of All of them</p>
          </div>
          <div>
            <h2 className='text-2xl font-bold'>Game setting</h2>
            <div className='border-1 border-[#ffffff2c] flex gap-5 p-4 rounded mt-3 w-[20rem]'>
              <div>
                <span>Placement Point System</span>
                <ol>
                  <li>1: {room.winprice}</li>
                  <li>2: {Math.floor(room.winprice / 2)}</li>
                  <li>3: {Math.floor(room.winprice / 4)}</li>
                </ol>
              </div>
              <div>
                <span>Per kill</span>
                <ol>
                  <li>₹ 2</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default FullDetails