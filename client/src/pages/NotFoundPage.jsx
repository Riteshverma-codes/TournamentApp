import React from 'react'
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
    const navigate = useNavigate();
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white px-6 text-center">
            <h1 className="text-[120px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                404
            </h1>
            <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
            <p className="text-gray-400 max-w-md mb-8">
                Oops! The page you’re looking for doesn’t exist or has been moved.
            </p>

            <div className="flex gap-4">
                <button
                onClick={() => navigate("/")}
                    className="relative cursor-pointer py-2 px-8 text-black text-base font-bold nded-full overflow-hidden bg-white rounded-full transition-all duration-400 ease-in-out shadow-md hover:scale-105 hover:text-white hover:shadow-lg active:scale-90 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-500 before:to-blue-300 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-full hover:before:left-0"
                >
                    Go To Home!
                </button>


                <button
                    onClick={() => navigate(-1)}
                    className="bg-white text-center w-48 rounded-2xl h-14 cursor-pointer relative text-black text-xl font-semibold group"
                    type="button"
                >
                    <div
                        className="bg-green-400 rounded-xl h-12 w-1/4 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[184px] z-10 duration-500"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 1024 1024"
                            height="25px"
                            width="25px"
                        >
                            <path
                                d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
                                fill="#000000"
                                ></path>
                            <path
                                d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
                                fill="#000000"
                            ></path>
                        </svg>
                    </div>
                    <p className="translate-x-2">Go Back</p>
                </button>

            </div>
        </div>
    )
}

export default NotFoundPage