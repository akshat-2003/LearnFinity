import Cookies from "js-cookie";
import { Bell, Home, LogOut, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import UserContext from "../../Context/UserContext";

const InstructorHome = () => {
    const navigate = useNavigate();
    const {username, setUsername } = React.useContext(UserContext);
    const [headerTag, setHeaderTag] = useState("Home");

    const handleLogout = () => {
        Cookies.remove("token");
        Cookies.remove("role");
        localStorage.removeItem("username");
        setUsername("");
        navigate("/login");
    };

    useEffect(() => {
        if(location.pathname === "/instructor/home"){
            setHeaderTag("Home");
        }
        else if(location.pathname === "/instructor/notifications"){
            setHeaderTag("Notifications")
        }
        else if(location.pathname === "/instructor/profile"){
            setHeaderTag("Profile");
        }
    }, [location.pathname])

    return (
        <div className="min-h-screen flex flex-col bg-white text-gray-900">
            <header className="bg-white-500 text-orange-500 px-10 py-4 flex flex-wrap justify-between items-center">
                <div className="text-2xl font-bold">{username}'s {headerTag}</div>
                <div className="flex items-center space-x-4 flex-wrap">
                    <NavLink to="/instructor/home">
                        <Home className="cursor-pointer" />
                    </NavLink>
                    <NavLink to="/instructor/notifications">
                        <Bell className="cursor-pointer" />
                    </NavLink>
                    <NavLink to="/instructor/profile">
                        <User className="cursor-pointer" />
                    </NavLink>
                    <LogOut className="cursor-pointer text-red-500" onClick={handleLogout} />
                </div>
            </header>

            <Outlet />

            <footer className="bg-white-500 text-orange-500 text-center p-4 mt-auto">
                <p>&copy; 2025 EdTech. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default InstructorHome;
