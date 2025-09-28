import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"

const Signup = () => {
    return (
        <Dialog>
            <DialogTrigger>
                <button
                class="relative py-1.5 px-6 cursor-pointer text-white font-semibold overflow-hidden bg-[#364158] rounded-md transition-all duration-400 ease-in-out shadow-md hover:scale-105 hover:text-white hover:shadow-lg active:scale-90 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-500 before:to-blue-300 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-md hover:before:left-0"
            >
                Sign up
            </button></DialogTrigger>
            <DialogContent className="overflow-y-scroll w-full h-full">
                <div class="relative py-3 sm:max-w-xs sm:mx-auto">
                    <div
                        class="min-h-96 px-8 py-6 mt-4 text-left  dark:bg-gray-900 rounded-xl shadow-lg"
                    >
                        <div class="flex flex-col justify-center items-center h-full select-none">
                            <div class="flex flex-col items-center justify-center gap-2 mb-8">
                                <div class="w-12 h-12 rounded-3xl overflow-hidden bg-gray-700"> <img src="/sigmacat.webp" /></div>
                                <p class="m-0 text-[16px] font-semibold dark:text-white">
                                    Creaet a account
                                </p>
                                <span class="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]"
                                >Get started with our app, just start section and enjoy experience.
                                </span>
                            </div>
                            <div class="w-full flex flex-col gap-2">
                                <label class="font-semibold text-xs text-gray-400" htmlFor="username">Username</label>
                                <input
                                    id='username'
                                    placeholder="ex: alonegamer...."
                                    class="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                />
                            </div>
                        </div>
                        <div class="w-full flex flex-col gap-2">
                            <label class="font-semibold text-xs text-gray-400" htmlFor="email">Email</label>
                            <input
                                id='email'
                                placeholder="ex: alone@gmail.com..."
                                class="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                type="email"
                            />
                        </div>
                        <div class="w-full flex flex-col gap-2">
                            <label class="font-semibold text-xs text-gray-400" htmlFor="password">Password</label>
                            <input
                                id='password'
                                placeholder="ex: alone123@..."
                                class="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                type="password"
                            />
                        </div>
                        <div class="w-full flex flex-col gap-2">
                            <label class="font-semibold text-xs text-gray-400" htmlFor="file">Profile</label>
                            <input
                                id='file'
                                placeholder="ex: alone123@..."
                                class="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                type="file"
                                accept='image/*'
                            />
                        </div>
                        <div>
                            <button
                                class="py-1 px-8 bg-blue-500 hover:bg-blue-800 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
                            >
                                Sign up
                            </button>
                        </div>
                        <p class="flex justify-center space-x-1 mt-2">
                            <span class="text-slate-700"> Have an account? </span>
                            <a class="text-blue-500 hover:underline" href="#">Login</a>
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default Signup