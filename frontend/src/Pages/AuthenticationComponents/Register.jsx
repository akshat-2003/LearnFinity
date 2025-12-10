import axios from "axios";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [registerForm, setRegisterForm] = useState({
        username: "",
        password: "",
        email: "",
    });

    const [role, setRole] = useState("");
    const [otp, setOtp] = useState("");
    const [showOtpModal, setShowOtpModal] = useState(false);

    const handleRegisterForm = (e) => {
        setRegisterForm({
            ...registerForm,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (type) => {
        console.log(type)
        setRole(type);
        try {
            if (registerForm.username === "") {
                alert("Please Enter Username");
            }
            else if (registerForm.email === "") {
                alert("Please Enter Email");
            }
            else if (registerForm.password === "") {
                alert("Please Enter Password");
            }
            else {
                const response = await axios.post(`http://localhost:8080/${type}/register`,
                    {
                        username: registerForm.username,
                        email: registerForm.email,
                        password: registerForm.password
                    },
                    {
                        headers: {
                            "content-type": "application/json"
                        }
                    }
                );
                alert(response.data.message);
                setShowOtpModal(true);
            }
        }
        catch (error) {
            alert(error.response.data.message);
        }
    };

    const handleOtpVerify = async (e) => {
        try {
            if (otp === "") {
                alert("Please Enter OTP");
            }
            else {
                const response = await axios.post(`http://localhost:8080/${role}/verify`,
                    {
                        username: registerForm.username,
                        email: registerForm.email,
                        password: registerForm.password
                    },
                    {
                        headers: {
                            "content-type": "application/json"
                        },
                        params: {
                            otp: otp
                        }
                    }
                )
                setShowOtpModal(false);
                navigate("/login");
            }
        }
        catch (error) {
            alert(error.response.data.message);
        }
    }

    const handleClose = async() => {
        console.log("Deleting OTP for:", registerForm.email); 

            if (!registerForm.email) {
                alert("Email is missing!"); 
                return;
            }
        console.log(role);
        try{
            const response = await axios.post(`http://localhost:8080/${role}/deleteOtp`,
                {
                    email: registerForm.email
                },
                {
                    headers: {
                        "content-type": "application/json"
                    }
                }
            );
            setShowOtpModal(false);
            console.log(response.data.message);
            navigate("/register");
        }
        catch(error) {
            console.log(error)
        }
    }

    return (
        <div className="flex justify-center items-center bg-white">
            <div className="bg-white p-8 rounded-lg w-full max-w-lg">
                <h2 className="text-3xl font-semibold text-center text-orange-500 mb-6">
                    Register
                </h2>
                <form>
                    <div className="mb-5">
                        <label className="block text-gray-700 mb-2 text-lg">Username</label>
                        <input
                            type="text"
                            placeholder="Enter username"
                            value={registerForm.username}
                            onChange={handleRegisterForm}
                            name="username"
                            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 mb-2 text-lg">Email</label>
                        <input
                            type="email"
                            placeholder="Enter email"
                            value={registerForm.email}
                            onChange={handleRegisterForm}
                            name="email"
                            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 mb-2 text-lg">Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={registerForm.password}
                            onChange={handleRegisterForm}
                            name="password"
                            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full bg-orange-500 text-white py-3 text-lg rounded-md hover:bg-orange-600 transition duration-300 mb-4"
                        onClick={() => handleSubmit("instructor")}
                    >
                        Register as Instructor
                    </button>

                    <button
                        type="button"
                        className="w-full bg-white text-orange-500 border border-orange-500 py-3 text-lg rounded-md hover:bg-orange-100 transition duration-300"
                        onClick={() => handleSubmit("student")}
                    >
                        Register as Student
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500 text-lg">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <button className="w-full bg-red-500 text-white py-3 text-lg rounded-md flex items-center justify-center space-x-3 hover:bg-red-600 transition duration-300">
                    <FcGoogle className="text-2xl" />
                    <span>Sign in with Google</span>
                </button>

                {showOtpModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
                            {/* Close Button */}
                            <div className="flex justify-end">
                                <button
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                    onClick={handleClose}
                                >
                                    &times;
                                </button>
                            </div>

                            <h3 className="text-2xl font-semibold text-orange-500 text-center mb-4">
                                OTP Verification
                            </h3>
                            <p className="text-gray-600 text-center mb-4">
                                Enter the OTP sent to your email.
                            </p>
                            <input
                                type="text"
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-lg mb-4"
                            />
                            <button
                                className="w-full bg-orange-500 text-white py-3 text-lg rounded-md hover:bg-orange-600 transition duration-300"
                                onClick={handleOtpVerify}
                            >
                                Verify OTP
                            </button>
                        </div>
                    </div>
                )}


            </div>
        </div>
    );
}

export default Register;
