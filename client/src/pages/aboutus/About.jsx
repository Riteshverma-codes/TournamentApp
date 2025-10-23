import React from 'react'
import "../players/home/home.css"
import OurStory from './OurStory'

const About = () => {
    return (
        <>
        <div className="mainediv">
            <video src="/planing-video.mp4" autoPlay muted loop></video>
            <div className='homePage'>
                <div className="centerDiv">
                    <h2 className='md:w-[67%] '> We aim to make esports accessible to every gamer. Everyone deserves a fair chance to play and win</h2>
                </div>
            </div>
        </div>
        <OurStory/>
        </>
    )
}

export default About