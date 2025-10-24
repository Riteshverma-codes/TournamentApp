import React from 'react'

const GetStarted = () => {
    return (
        <div className='bg-[#171C26] w-full h-full flex flex-col justify-center'>
            <div className='flex justify-center items-center -mt-4 md:py-15 py-6 text-center'>
                <h2 className='md:text-5xl text-2xl font-extrabold'>Get started with <br /> Survival</h2>
            </div>

            <div className='flex flex-col md:flex-row justify-around gap-5 items-center md:px-8'>
                <div className='flex justify-center flex-col items-center md:w-[20%] w-full text-center gap-3'>
                    <div>
                        <svg className="f--icon-xxlarge f--icon-xlarge--mobile" width="3.5em" height="3.5em" viewBox="0 0 24 24" fill="currentColor"><path fill="currentColor" d="M20 4.25h-1.275a2.246 2.246 0 0 0-2.225-2h-9a2.246 2.246 0 0 0-2.225 2H4A1.752 1.752 0 0 0 2.25 6v1.65a4.024 4.024 0 0 0 3.568 4.05 6.765 6.765 0 0 0 5.432 4v1.6c-1.938.258-3 1.543-3 3.7v.75h7.5V21c0-2.153-1.062-3.438-3-3.7v-1.6a6.765 6.765 0 0 0 5.432-4 4.024 4.024 0 0 0 3.568-4.05V6A1.752 1.752 0 0 0 20 4.25ZM3.75 7.65V6A.25.25 0 0 1 4 5.75h1.25V9a6.844 6.844 0 0 0 .085 1.019A2.448 2.448 0 0 1 3.75 7.65Zm10.437 12.6H9.813c.2-1.043.887-1.5 2.187-1.5s1.985.457 2.187 1.5Zm-2.187-6A5.256 5.256 0 0 1 6.75 9V4.5a.751.751 0 0 1 .75-.75h9a.751.751 0 0 1 .75.75V9A5.256 5.256 0 0 1 12 14.25Zm8.247-6.6a2.448 2.448 0 0 1-1.585 2.369A6.844 6.844 0 0 0 18.75 9V5.75H20a.25.25 0 0 1 .25.25Z"></path></svg>
                    </div>
                    <h4 className='text-3xl font-bold'>Play</h4>
                    <p>Easy access to esports no matter your skill-level.</p>
                </div>

                <div className='flex justify-center flex-col items-center md:w-[24%] w-full text-center gap-3'>
                    <div>
                        <svg className="f--icon-xxlarge f--icon-xlarge--mobile" width="3.5em" height="3.5em" viewBox="0 0 24 24" fill="currentColor"><path fill="currentColor" d="M15.25 5.783c-1.654 0-3 1.344-3 2.995s1.346 2.995 3 2.995 3-1.344 3-2.995-1.346-2.995-3-2.995Zm0 4.49c-.827 0-1.5-.671-1.5-1.495a1.5 1.5 0 0 1 3 0 1.5 1.5 0 0 1-1.5 1.495Zm6.176-7.204a.75.75 0 0 0-.55-.542c-.244-.059-6.02-1.408-9.789 2.363a19.066 19.066 0 0 0-1.336 1.491L7.66 6.83a5.737 5.737 0 0 0-4.396 3.521l-.96 2.39a.75.75 0 0 0 .859 1.012l3.366-.749c-.053.173-.105.336-.159.516-.135.446-.016.926.311 1.252L9.2 17.293a1.257 1.257 0 0 0 1.213.323c.215-.057.406-.112.611-.168l-.756 3.39a.748.748 0 0 0 1.011.859l2.387-.958c1.861-.736 3.216-2.417 3.527-4.349l.436-2.019c.502-.406 1.01-.851 1.547-1.388 3.773-3.775 2.314-9.664 2.25-9.913Zm-17.199 8.91.43-1.072c.543-1.366 1.786-2.361 3.28-2.604l.546-.117c-.247.419-.465.844-.664 1.276-.01.021-.021.042-.029.063a20.887 20.887 0 0 0-.727 1.822l-2.836.631Zm5.934 4.151-2.313-2.314c.305-1.01.588-1.891.905-2.715l4.19 4.183c-.822.296-1.721.562-2.782.846Zm5.56-.02a4.222 4.222 0 0 1-2.609 3.234l-1.069.429.626-2.811a19.238 19.238 0 0 0 1.877-.704l.038-.017c.426-.189.841-.397 1.244-.628l-.107.497Zm-1.28-1.45L9.398 9.625c.626-1.229 1.454-2.377 2.751-3.676 2.613-2.615 6.582-2.26 7.918-2.05.238 1.352.674 5.395-1.951 8.022-1.3 1.301-2.421 2.12-3.675 2.739Z"></path></svg>
                    </div>
                    <h4 className='text-3xl font-bold'>Organize</h4>
                    <p>Create competitions and monetize your community.</p>
                </div>

                <div className='flex justify-center flex-col items-center md:w-[25%] w-full text-center gap-3'>
                    <div>
                        <svg className="f--icon-xxlarge f--icon-xlarge--mobile" width="3.5em" height="3.5em" viewBox="0 0 24 24" fill="currentColor"><path fill="currentColor" d="M7.53 8.53 4.061 12l3.469 3.47a.75.75 0 1 1-1.06 1.06l-4-4a.749.749 0 0 1 0-1.06l4-4a.75.75 0 0 1 1.06 1.06Zm14 2.94-4-4a.75.75 0 0 0-1.06 1.06L19.939 12l-3.469 3.47a.75.75 0 1 0 1.06 1.06l4-4a.749.749 0 0 0 0-1.06ZM15.263 3.3a.749.749 0 0 0-.965.439l-6 16a.749.749 0 0 0 .439.965.736.736 0 0 0 .263.046.75.75 0 0 0 .7-.487l6-16a.749.749 0 0 0-.437-.963Z"></path></svg>
                    </div>
                    <h4 className='text-3xl font-bold'>Develop</h4>
                    <p>Launch, scale and monetize esports games.</p>
                </div>
            </div>

        </div>
    )
}

export default GetStarted



































