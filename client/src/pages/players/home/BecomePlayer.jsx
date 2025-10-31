import React from 'react'
import "./home.css"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

const BecomePlayer = () => {
    return (
        <div className='becomecontainer'>
            <img src="becomeplayer.png" alt="become plyar image" className='w-full object-bottom' />
            <div className='lblqdn1cm'>
                <div className='lblqdnvs'>
                    <h2 className='_1g5fn6x8w'>Become an organizer</h2>
                    <div className='lblqdnim'>
                        <p className='ggyfo1rk'>Create a Space for free to host your own competitions, build a membership community and monetize.</p>
                    </div>
                    <Dialog>
                        <DialogTrigger>
                            <div
                                className="relative text-lg md:py-4 py-3 px-5 md:px-8 cursor-pointer text-white font-semibold overflow-hidden bg-[#364158] rounded-md transition-all duration-400 ease-in-out shadow-md hover:scale-105 hover:text-white hover:shadow-lg active:scale-90 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-500 before:to-blue-300 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-md hover:before:left-0"
                            >
                                Become a Player
                            </div></DialogTrigger>
                        <DialogContent>
                            <DialogTitle className="hidden"/>
                            <div className='h-[300px] flex items-center justify-center content-center text-center'>
                                <span className='text-gray-800 font-bold text-4xl'>Coming Soon....</span>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
    )
}

export default BecomePlayer