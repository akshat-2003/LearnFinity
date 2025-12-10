import axios from "axios";
import Cookies from "js-cookie";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserContext from "../../Context/UserContext";

function Login() {

    const navigate = useNavigate();
    const { setUsername } = React.useContext(UserContext);
    const [loginForm, setLoginForm] = useState({
        username: "",
        password: "",
        role: "student",
    });

    const handleLoginForm = async (e) => {
        e.preventDefault();
        try {
            if (loginForm.username === "") {
                alert("Please Enter Username");
            }
            else if (loginForm.password === "") {
                alert("Please Enter Password");
            }
            else if (loginForm.role === "") {
                alert("Please Select Role");
            }
            else {
                const role = loginForm.role.toLowerCase();
                const response = await axios.post(`http://localhost:8080/${role}/login`,
                    {

                        username: loginForm.username,
                        password: loginForm.password

                    },
                    {
                        headers: {
                            "content-type": "application/json"
                        }
                    }  
                );
                const token = response.data.body;
                Cookies.set("token", token, {expires: 0.5, sameSite: "strict"});
                Cookies.set("role", role, { expires: 0.5, sameSite: "strict" });
                localStorage.setItem("username", loginForm.username);
                setUsername(loginForm.username);
                navigate(`/${role}/home`);
            }
        } catch (error) {
            alert(error.response.data.message);
        }
    };

    return (
        <div className="flex justify-center items-center bg-white">
            <div className="bg-white p-10 rounded-lg w-[500px]">
                <h2 className="text-3xl font-semibold text-center text-orange-500 mb-6">
                    Login
                </h2>
                <form onSubmit={handleLoginForm}>
                    <div className="mb-5">
                        <label className="block text-gray-700 mb-2 text-lg">Username</label>
                        <input
                            type="text"
                            placeholder="Enter username"
                            value={loginForm.username}
                            name="username"
                            onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-lg"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 mb-2 text-lg">Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={loginForm.password}
                            name="password"
                            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-lg"
                        />
                    </div>

                    <div className="mb-5 relative">
                        <label className="block text-gray-700 mb-2 text-lg">Role</label>
                        <div className="relative">
                            <select
                                value={loginForm.role}
                                name="role"
                                onChange={(e) => setLoginForm({ ...loginForm, [e.target.name]: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 text-lg appearance-none bg-white"
                            >
                                <option value="Student">Student</option>
                                <option value="Instructor">Instructor</option>
                            </select>
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                ▼
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-orange-500 text-white py-3 rounded-md text-lg font-semibold hover:bg-orange-600 transition duration-300"
                        onChange={handleLoginForm}
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
