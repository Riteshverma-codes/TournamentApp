import React, { useState } from 'react'
import { toast } from "sonner"
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import Serverurl from '@/api/Serverurl'
import { useAuth } from '@/context/useAuth.js';
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const InputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await Serverurl.post("/api/ff/user/login", formData);
            if (response.status == 200) {

                const { jwtToken, userExit } = response.data;
                login(jwtToken, userExit)
                setFormData({
                    email: "",
                    password: ""
                })
                navigate("/")
                toast("Login Successfully")
            }
            console.log(response)
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <Dialog>
            <DialogTrigger>
                <div
                    className="relative md:py-1.5 md:px-6 px-4 py-2 whitespace-nowrap cursor-pointer text-white font-semibold overflow-hidden bg-[#364158] rounded-md transition-all duration-400 ease-in-out shadow-md hover:scale-105 hover:text-white hover:shadow-lg active:scale-90 before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-blue-500 before:to-blue-300 before:transition-all before:duration-500 before:ease-in-out before:z-[-1] before:rounded-md hover:before:left-0"
                >
                    Log in
                </div></DialogTrigger>
            <DialogContent>
                <DialogTitle className="hidden" />
                <form onSubmit={handleSubmit}>
                    <div className="relative py-3 sm:max-w-xs sm:mx-auto">
                        <div
                            className="min-h-96 px-8 py-6 mt-4 text-left  dark:bg-gray-900 rounded-xl shadow-lg"
                        >
                            <div className="flex flex-col justify-center items-center h-full select-none">
                                <div className="flex flex-col items-center justify-center gap-2 mb-8">
                                    <div className="w-12 h-12 rounded-3xl overflow-hidden bg-gray-700"> <img src="/sigmacat.webp" /></div>                                <p className="m-0 text-[16px] font-semibold dark:text-white">
                                        Login to your Account
                                    </p>
                                    <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]"
                                    >Get started with our app, just start section and enjoy experience.
                                    </span>
                                </div>
                                <div className="w-full flex flex-col gap-2">
                                    <label className="font-semibold text-xs text-gray-400" htmlFor="email">Email</label>
                                    <input
                                        id='email'
                                        name='email'
                                        type='email'
                                        value={formData.email}
                                        onChange={InputChange}
                                        placeholder="ex: alone@gmail.com.."
                                        className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                    />
                                </div>
                            </div>
                            <div className="w-full flex flex-col gap-2">
                                <label className="font-semibold text-xs text-gray-400" htmlFor="password">Password</label>
                                <input
                                    id='password'
                                    name='password'
                                    value={formData.password}
                                    onChange={InputChange}
                                    placeholder="ex: alone123123@..."
                                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                    type="password"
                                />
                            </div>
                            <div>
                                <button
                                    className="py-1 px-8 bg-blue-500 hover:bg-blue-800 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
                                >
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default Login