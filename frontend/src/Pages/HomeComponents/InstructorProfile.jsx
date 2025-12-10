import React, { useState, useContext, useEffect } from "react";
import UserContext from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";

const InstructorProfile = () => {
    const { username } = useContext(UserContext);
    const navigate = useNavigate();
    const [userDetails, setUserDetails] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const token = Cookies.get('token');

    useEffect(() => {
        // Fetch user details from backend API using axios
        const fetchUserDetails = async () => {
            try {
                const response = await axios.get("http://localhost:8080/instructor/getUserDetails", {
                    params: { username },
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                });
                setUserDetails(response.data);
            } catch (error) {
                console.error("Error fetching user details:", error);
            }
        };

        if (username) {
            fetchUserDetails();
        }
    }, [username, token]);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            await axios.put("http://localhost:8080/instructor/editUserDetails", {
                username: userDetails.username,
                email: userDetails.email,
                password: newPassword,
            }, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating user details:", error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-white text-gray-900">
            <main className="flex-grow p-10">
                <div className="bg-gray-100 p-6 rounded-lg shadow-md max-w-md mx-auto">
                    <h2 className="text-xl font-semibold mb-4">Profile Details</h2>
                    {userDetails ? (
                        <>
                            <div className="mb-2">
                                <label className="font-medium">Username:</label>
                                <p className="text-gray-700">{userDetails.username}</p>
                            </div>
                            <div className="mb-2">
                                <label className="font-medium">Email:</label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        value={userDetails.email}
                                        onChange={(e) => setUserDetails({...userDetails, email: e.target.value})}
                                        className="border p-1 w-full"
                                    />
                                ) : (
                                    <p className="text-gray-700">{userDetails.email}</p>
                                )}
                            </div>
                            {isEditing && (
                                <div className="mb-2">
                                    <label className="font-medium">New Password:</label>
                                    <input
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="border p-1 w-full"
                                    />
                                </div>
                            )}
                            {isEditing ? (
                                <button
                                    onClick={handleSave}
                                    className="bg-orange-500 text-white px-4 py-2 rounded mt-4">
                                    Save
                                </button>
                            ) : (
                                <button
                                    onClick={handleEdit}
                                    className="bg-blue-500 text-white px-4 py-2 rounded mt-4">
                                    Edit Profile
                                </button>
                            )}
                        </>
                    ) : (
                        <p>Loading profile details...</p>
                    )}
                </div>
            </main>

            <footer className="bg-white-500 text-orange-500 text-center p-4 mt-auto">
                <p>&copy; 2025 EdTech. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default InstructorProfile;
