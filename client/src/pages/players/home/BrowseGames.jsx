import React from 'react'
import "./home.css"

const BrowseGames = () => {
    return (
        <>
        <h2 className='ml-3 pt-4 text-3xl font-extrabold mb-1'>Brows games</h2>
        <div className='flex gap-6 flex-wrap'>
            <div className="h-56 w-47 space-y-1.5 mt-2 md:flex-col">
                <img src="freefire-btl.jpeg" alt="free fire image" className="w-full h-full object-cover rounded-sm" />
                <p className='font-bold text-[1rem] ml-1'>Garena Free fire</p>
            </div>
            <div className="h-56 w-47 space-y-1.5 mt-2">
                <img src="pubg-btl.jpeg" alt="free fire image" className="w-full h-full object-cover rounded-sm" />
                <p className='font-bold text-[1rem] ml-1'>PUBG:BATTLEGROUNDS</p>
            </div>
        </div>
        </>
    )
}

export default BrowseGames