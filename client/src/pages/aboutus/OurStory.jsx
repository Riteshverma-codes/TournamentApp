import React from 'react'

const OurStory = () => {
    return (
        <div className='flex px-8'>
            <div className='space-y-3 md:mt-20'>
                <h1 className='md:text-5xl md:font-extrabold font-bold'>Our story</h1>
                <h3 className='md:text-2xl font-bold ml-2 mt-8'>What we do</h3>
                <p className=' ml-3'>We’re a group of four friends who share one passion — gaming. What started as a simple idea to host better, fairer tournaments has grown into a mission to make esports accessible for everyone.</p>
                <h3 className='md:text-2xl font-bold ml-2 mt-8'>Who We Are</h3>
                <p className=' ml-3'>We’re a small but dedicated team of gamers, tech lovers, and dreamers who believe in the power of esports. Together, we’re working to build a platform that gives every gamer — no matter where they come from — a fair chance to play, compete, and win.</p>
            </div>
            <div className='mt-4 md:flex hidden'>
                <img src="/girls-stand.png" alt="girls image" />
            </div>
     </div>
    )
}

export default OurStory