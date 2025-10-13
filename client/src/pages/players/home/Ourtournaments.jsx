import OVButton from '@/components/OVButton';
import TournamentSkeleton from '@/components/TournamentSkeleton';
import React, { Suspense,lazy } from 'react'
import { Link } from 'react-router-dom';
const Card = lazy(() => import("./Card"))

const Ourtournaments = () => {
    return (
        <>
            <div className='w-full h-10 shadow-[0_-60px_30px_34px_#000000cc]  opacity-95 '>
            </div>

            <div className='w-full md:px-5 px-2 mb-5'>
                <div className='flex justify-between'>
                    <h2 className='md:text-3xl text-[1.2em] font-extrabold'>Tournaments for you</h2>
                    <Link to="/game">
                        <OVButton />
                    </Link>
                </div>

                <Suspense fallback={<TournamentSkeleton/>}>
                    <Card />
                </Suspense>
            </div>
        </>
    )
}

export default Ourtournaments

