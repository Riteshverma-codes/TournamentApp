import React from 'react'
import "./home.css"
import Button from '@/components/Button';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <div className="mainediv">
        <video src="public/free-fire.mp4" autoPlay muted loop></video>
        <div className='homePage'>
          <div className="centerDiv">
            <div className="imagebox mb-3">
              <img src="/LOGO.png" alt="battle logo" />
            </div>
            <h2>Welcome To Tournament App</h2>
            <p>Allstars is the prove your skills in top-tier Tournament with big prizes pool</p>
            <div className='mt-1'>
              <Link to="/game">
                <Button title="Play Game" rotate="164" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home;