import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import Serverurl from '@/api/Serverurl';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/useAuth';

const Signup = () => {
    const { login } = useAuth();
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });
    const [profilephoto, setProfilephoto] = useState("");

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setFormData({
            ...formData,
            [name]: value
        })
    }
    const handleFileChange = (e) => {
        setProfilephoto(e.target.files[0]);
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        // convert state into formdata
        const fd = new FormData();
        fd.append("username", formData.username);
        fd.append("email", formData.email);
        fd.append("password", formData.password);
        fd.append("profilephoto", profilephoto);

        try {
            const response = await Serverurl.post("/api/ff/user/register", fd, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (response.status == 201) {

                const { jwtToken, user } = response.data;
                console.log(jwtToken, user)
                login(jwtToken, user)

                setFormData({
                    username: "",
                    email: "",
                    password: "",
                })
                navigate("/")
                toast("Register Successfully")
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
                    Sign up
                </div></DialogTrigger>
            <DialogContent className="overflow-y-scroll w-full h-full">
                <DialogTitle className="hidden" />
                <form onSubmit={handleSubmit}>
                    <div className="relative py-3 sm:max-w-xs sm:mx-auto">
                        <div
                            className="min-h-96 px-8 py-6 mt-4 text-left  dark:bg-gray-900 rounded-xl shadow-lg"
                        >
                            <div className="flex flex-col justify-center items-center h-full select-none">
                                <div className="flex flex-col items-center justify-center gap-2 mb-8">
                                    <div className="w-12 h-12 rounded-3xl overflow-hidden bg-gray-700"> <img src="/sigmacat.webp" /></div>
                                    <p className="m-0 text-[16px] font-semibold dark:text-white">
                                        Creaet a account
                                    </p>
                                    <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]"
                                    >Get started with our app, just start section and enjoy experience.
                                    </span>
                                </div>
                                <div className="w-full flex flex-col gap-2">
                                    <label className="font-semibold text-xs text-gray-400" htmlFor="username">Username</label>
                                    <input
                                        id='username'
                                        name='username'
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                        placeholder="ex: alonegamer...."
                                        className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                    />
                                </div>
                            </div>
                            <div className="w-full flex flex-col gap-2">
                                <label className="font-semibold text-xs text-gray-400" htmlFor="email">Email</label>
                                <input
                                    id='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="ex: alone@gmail.com..."
                                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                    type="email"
                                />
                            </div>
                            <div className="w-full flex flex-col gap-2">
                                <label className="font-semibold text-xs text-gray-400" htmlFor="password">Password</label>
                                <input
                                    id='password'
                                    name='password'
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="ex: alone123@..."
                                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                    type="password"
                                />
                            </div>
                            <div className="w-full flex flex-col gap-2">
                                <label className="font-semibold text-xs text-gray-400" htmlFor="file">Profile</label>
                                <input
                                    id='file'
                                    name='profilephoto'
                                    onChange={handleFileChange}
                                    placeholder="ex: alone123@..."
                                    className="border rounded-lg px-3 py-2 mb-5 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                                    type="file"
                                    accept='image/*'
                                />
                            </div>
                            <div>
                                <button
                                    className="py-1 px-8 bg-blue-500 hover:bg-blue-800 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
                                >
                                    Sign up
                                </button>
                            </div>

                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default Signup