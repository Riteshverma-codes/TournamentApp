import React from 'react'
import { NavLink } from 'react-router-dom'
import Login from './Login'
import Signup from './Signup'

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
       <Login/>
       <Signup/>
      </div>
    </header>
  )
}

export default Headers