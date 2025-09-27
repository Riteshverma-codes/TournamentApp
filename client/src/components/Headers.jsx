import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const Headers = () => {
  return (
    <header className="h-14 bg-[#171C26] flex items-center justify-between px-6 -ml-17">
      {/* Logo image here */}
      <div className='flex space-x-9 justify-center items-center'>

        <NavLink to="/">
          <div className='w-12 -ml-5'>
            <img src="/LOGO.png" alt="LOGO" />
          </div>
        </NavLink>

        {/* links here */}
        <nav className='flex space-x-7'>
          <NavLink to="/game" className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold border-b-2 border-blue-500 pb-3 mt-4"
              : "text-[#7789AF] font-semibold hover:text-white pb-3 mt-4"
          }>Games</NavLink>

          <NavLink to="/space" className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold border-b-2 border-blue-500 pb-3 mt-4"
              : "text-[#7789AF] font-semibold hover:text-white pb-3 mt-4"
          }>Spces</NavLink>

          <NavLink to="/about" className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold border-b-2 border-blue-500 pb-3 mt-4"
              : "text-[#7789AF] font-semibold hover:text-white pb-3 mt-4"
          }>About</NavLink>

          <NavLink to="/contactus" className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold border-b-2 border-blue-500 pb-3 mt-4"
              : "text-[#7789AF] font-semibold hover:text-white pb-3 mt-4"
          }>Contact us</NavLink>
        </nav>
      </div>
      {/* buttons here */}
      <div className='flex space-x-4'>
        <Dialog>
          <DialogTrigger>   <button
            class="relative py-1.5 px-6 cursor-pointer text-white font-semibold overflow-hidden bg-[#364158] rounded-md transition-all duration-400 ease-in-out shadow-md hover:scale-105 hover:text-white hover:shadow-lg active:scale-90 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-500 before:to-blue-300 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-md hover:before:left-0"
          >
            Log in
          </button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log in to our accont</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete your account
                and remove your data from our servers.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>

        <button
          class="relative py-1.5 px-6 cursor-pointer text-black text-base font-semibold overflow-hidden bg-white rounded-md transition-all duration-400 ease-in-out shadow-md hover:scale-105 hover:text-white hover:shadow-lg active:scale-90 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-500 before:to-blue-300 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-md hover:before:left-0"
        >
          Sign up
        </button>

      </div>
    </header>
  )
}

export default Headers