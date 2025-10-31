import React from 'react'
import "./home.css"
import { Link } from 'react-router-dom'

const BrowseGames = () => {
    return (
        <div className='mb-14'>
        <h2 className='ml-3 pt-5 text-3xl font-extrabold mb-1'>Brows games</h2>
        <div className='flex gap-6 h-77 p-3 flex-nowrap md:overflow-x-hidden overflow-x-scroll overflow-y-hidden'>
            <Link to="/game">
            <div className="h-56 w-47 space-y-1.5 mt-2 md:flex-col">
                <img src="freefire-btl.jpeg" alt="free fire image" className="w-full h-full object-cover rounded-sm hover:scale-105 transition-all duration-400 ease-in-out cursor-pointer" />
                <p className='font-bold text-[1rem] ml-1'>Garena Free fire</p>
            </div>
            </Link>
            <div className="h-56 w-47 space-y-1.5 mt-2">
                <img src="pubg-btl.jpeg" alt="free fire image" className="w-full h-full object-cover rounded-sm hover:scale-105 transition-all duration-400 ease-in-out cursor-pointer" />
                <p className='font-bold text-[1rem] ml-1'>PUBG:BATTLEGROUNDS</p>
            </div>
        </div>
        </div>
    )
}

export default BrowseGames