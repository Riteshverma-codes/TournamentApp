import { useAuth } from '@/context/useAuth';
import React from 'react'
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import Login from './Login';
import Signup from './Signup';

const MobileHeader = () => {
    const { user, logout } = useAuth();
    return (
        <Sheet className="flex items-center pr-[1em] justify-between">

            <div className='flex w-full justify-between p-3'>
                <NavLink to="/">
                    <div className='w-12'>
                        <img src="/LOGO.png" alt="LOGO" />
                    </div>
                </NavLink>

            </div>
            {
                user ? (<>
                
                <SheetTrigger asChild>
                    <Button size="icon" className="rounded-full hover:bg-gray-300 cursor-pointer" variant="outline">
                        <Menu className='text-black' />
                    </Button>
                </SheetTrigger>
                    <DropdownMenu >
                        <SheetContent className="flex flex-col">
                            <SheetHeader className="flex flex-row items-center justify-between mt-2">
                                <SheetTitle className="hidden"></SheetTitle>
                                <div className='flex'>
                                    <DropdownMenuTrigger asChild className="mr-7">
                                        <Avatar className="w-10 h-10 cursor-pointer">
                                            <AvatarImage src={user.photoURL || "https://github.com/shadcn.png"} />
                                            <AvatarFallback>CN</AvatarFallback>
                                        </Avatar>
                                    </DropdownMenuTrigger>

                                </div>
                            </SheetHeader>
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
                                            <DropdownMenuItem>
                                                Dashboard
                                            </DropdownMenuItem>
                                        </>
                                    )
                                }
                            </DropdownMenuContent>
                            <Separator className='mr-2' />
                            <div className='flex space-x-9 px-6'>
                                {/* links here */}
                                <nav className='flex flex-col space-x-2'>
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
                            {user.isAdmin === true && (
                                <SheetFooter>
                                    <SheetClose asChild>
                                        <Button type="submit">Dahboard</Button>
                                    </SheetClose>
                                </SheetFooter>
                            )}

                            <Button className="bg-black text-white hover:bg-gray-200 cursor-pointer  w-full py-6 rounded-none font-bold absolute bottom-0 left-0" onClick={logout}>
                                Log out
                            </Button>
                        </SheetContent>
                    </DropdownMenu>
                    </>
                )
                    : (
                        <div className='flex space-x-4'>
                            <Login />
                            <Signup />
                        </div>
                    )
            }

        </Sheet>
    )
}

export default MobileHeader