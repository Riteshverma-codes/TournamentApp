import React, { useState } from 'react'
import Overview from './Overview';
import Tournament from './Tournament';
import WinTeam from './WinTeam';

const FileRoute = () => {
    const [active, setActive] = useState("overview");


    const activeClass = "text-white border-b-2 border-blue-400";
    const inactiveClass = "bg-gray-200 text-black hover:text-white";

    return (
        <>
            <div className='p-5'>

                <div className='border-b-1 border-gray-700'>
                    <button onClick={() => setActive("overview")} className={`pb-3 bg-transparent mr-6 cursor-pointer text-blue-200 font-semibold duration-200 text-[1.2rem] ${active === "overview" ? activeClass : inactiveClass
                        }`}>Overview</button>
                    <button onClick={() => setActive("Tournaments")} className={`pb-3 bg-transparent mr-6 cursor-pointer text-blue-200 font-semibold duration-200 text-[1.2rem] ${active === "Tournaments" ? activeClass : inactiveClass
                        }`}>Tournaments</button>
                    <button onClick={() => setActive("winteam")} className={`pb-3 bg-transparent mr-6 cursor-pointer text-blue-200 font-semibold duration-200 text-[1.2rem] ${active === "winteam" ? activeClass : inactiveClass
                        }`}>Win Team</button>
                </div>

                {/* content show there */}
                <div className='mt-7 mb-2'>
                    {active === "overview" && <Overview onClick={() => setActive("Tournaments")}/>}
                    {active === "Tournaments" && <Tournament />}
                    {active === "winteam" && <WinTeam />}
                </div>
            </div>
         
        </>
    )
}

export default FileRoute