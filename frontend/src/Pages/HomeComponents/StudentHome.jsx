import Cookies from "js-cookie";
import { Bell, BookOpen, Home, LogOut, Search, ShoppingCart, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import UserContext from "../../Context/UserContext";


const StudentHome = () => {
    const navigate = useNavigate();
    const { username, setUsername } = React.useContext(UserContext);

    const [headerTag, setHeaderTag] = useState("Home");

    const handleLogout = () => {
        Cookies.remove("token");
        Cookies.remove("role");
        localStorage.removeItem("username");
        setUsername("");
        navigate("/login");
    };

    useEffect(() => {
        if(location.pathname === "/student/home"){
            setHeaderTag("Home");
        }
        else if(location.pathname === "/student/notifications"){
            setHeaderTag("Notifications")
        }
        else if(location.pathname === "/student/cart"){
            setHeaderTag("Cart");
        }
        else if(location.pathname === "/student/profile"){
            setHeaderTag("Profile");
        }
        else if(location.pathname === "/student/courses"){
            setHeaderTag("Courses");
        }
    }, [location.pathname])

    return (
        <div className="min-h-screen flex flex-col justify-between gap-0 bg-white text-gray-900">
            <header className="bg-white-500 text-orange-500 p-4 flex flex-wrap justify-between items-center">
                <div className="text-2xl font-bold">{username}'s {headerTag}</div>
                <div className="flex items-center space-x-4 flex-wrap">
                    <input type="text" placeholder="Search courses..." className="p-2 rounded-md text-black w-full sm:w-auto" />
                    <Search className="cursor-pointer" />
                    <NavLink to="/student/home">
                        <Home className="cursor-pointer" />
                    </NavLink>
                    <NavLink to="/student/notifications">
                        <Bell className="cursor-pointer" />
                    </NavLink>
                    <NavLink to="/student/cart">
                        <ShoppingCart className="cursor-pointer" />
                    </NavLink>
                    <NavLink to="/student/profile">
                        <User className="cursor-pointer" />
                    </NavLink>
                    <NavLink to="/student/courses">
                        <BookOpen className="cursor-pointer" />
                    </NavLink>
                    <LogOut className="cursor-pointer text-red-500" onClick={handleLogout} />
                </div>
            </header>

            <Outlet />

            <footer className="bg-white-500 text-orange-500 text-center p-4">
                <p>&copy; 2025 EdTech. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default StudentHome;