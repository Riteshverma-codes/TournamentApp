import React, { lazy, Suspense, useState } from 'react'
import Overview from './Overview';
const Tournament = lazy(() => import('./Tournament'));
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
                    {active === "overview" && <Overview onClick={() => setActive("Tournaments")} />}
                    {active === "Tournaments" && (<Suspense fallback={<TournamentSkeleton/>}><Tournament /></Suspense>)}
                    {active === "winteam" && <WinTeam />}
                </div>
            </div>

        </>
    )
}

export default FileRoute

const TournamentSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex bg-[#1a1f2e] rounded-xl p-4 items-center gap-4 shadow-md"
        >
          <div className="w-48 h-28 bg-gray-700 rounded-lg"></div>

          <div className="flex-1 space-y-3">
            <div className="h-3 w-32 bg-gray-700 rounded"></div>

            <div className="h-4 w-1/2 bg-gray-600 rounded"></div>

            <div className="flex items-center gap-4">
              <div className="h-3 w-12 bg-gray-700 rounded"></div>
              <div className="h-3 w-10 bg-gray-700 rounded"></div>
              <div className="h-3 w-12 bg-gray-700 rounded"></div>
              <div className="h-3 w-16 bg-gray-700 rounded"></div>
            </div>

            <div className="h-6 w-14 bg-blue-600 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
};
