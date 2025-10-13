import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Login from './Login'
import Signup from './Signup'
import { useAuth } from '../context/useAuth'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import MobileHeader from './MobileHeader'
const Headers = () => {

  const { user, logout } = useAuth();


  return (
    <>
      <header className="h-14 bg-[#171C26]  items-center justify-between px-6 -ml-16 hidden md:flex">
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
        {
          user ? (
            <DropdownMenu >
              <div className='flex'>
                <DropdownMenuTrigger asChild className="mr-7">
                  <Avatar className="w-10 h-10 cursor-pointer">
                    <AvatarImage src={user.photoURL || "https://github.com/shadcn.png"} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <Button className="bg-white text-black hover:bg-gray-200 cursor-pointer font-bold" onClick={logout}>
                  Log out
                </Button>
              </div>
              <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <NavLink to="my-learning" className=" hover:text-blue-400">
                      My Matches
                    </NavLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <NavLink to='profile' className=" hover:text-blue-400">
                      Edit Profile
                    </NavLink>
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                {
                  user.isAdmin === true && (
                    <>
                    <Link to="dashboard">
                      <DropdownMenuItem>
                        Dashboard
                      </DropdownMenuItem>
                    </Link>
                    </>
                  )
                }
              </DropdownMenuContent>
            </DropdownMenu>
          )
            : (
              <div className='flex space-x-4'>
                <Login />
                <Signup />
              </div>
            )
        }
      </header>

      {/* mobile header */}
      <div className="flex md:hidden justify-center md:bg-white items-center pr-3 md:z-[999]">
        <MobileHeader />
      </div>
    </>
  )
}

export default Headers