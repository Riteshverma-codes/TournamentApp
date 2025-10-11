import React from 'react'

const OVButton = () => {
    return (
        <button
            className="cursor-pointer group relative bg-white hover:bg-zinc-300 text-black font-semibold text-sm px-4 py-2 md:px-6 md:py-3 rounded-full transition-all duration-200 ease-in-out shadow hover:shadow-lg md:w-40 md:h-12"
        >
            <div className="relative flex items-center justify-center gap-2">
                <span className="relative inline-block overflow-hidden">
                    <span
                        className="block transition-transform duration-300 group-hover:-translate-y-full"
                    >
                        View More
                    </span>
                    <span
                        className="absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0"
                    >
                        See All
                    </span>
                </span>

                <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:rotate-45"
                    viewBox="0 0 24 24"
                >
                    <circle fill="currentColor" r="11" cy="12" cx="12"></circle>
                    <path
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2"
                        stroke="white"
                        d="M7.5 16.5L16.5 7.5M16.5 7.5H10.5M16.5 7.5V13.5"
                    ></path>
                </svg>
            </div>
        </button>
    )
}

export default OVButton