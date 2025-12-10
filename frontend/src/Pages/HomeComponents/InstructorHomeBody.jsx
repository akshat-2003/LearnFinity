import axios from "axios";
import Cookies from "js-cookie";
import { PlusCircle, X } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../../Context/UserContext";
import { CloudinaryImage } from "../../images/CloudinaryImage";

const InstructorHomeBody = () => {
    const { username } = useContext(Context);
    const [instructorCourses, setInstructorCourses] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [newCourse, setNewCourse] = useState({
        title: "",
        price: "",
        instructorName: username,
        description: "",
        courseImage: ""
    });
    const token = Cookies.get('token');
    const navigate = useNavigate();

    const handleAddCourse = async () => {
        try {
            const imageUrl = await CloudinaryImage(newCourse.courseImage);
            const response = await axios.post(
                "http://localhost:8080/course/addCourseByInstructor",
                {
                    title: newCourse.title,
                    price: newCourse.price,
                    instructorName: username,
                    description: newCourse.description,
                    courseImage: imageUrl
                },
                {
                    headers: {
                        "content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    params: { username }
                }
            );
            setInstructorCourses(response.data);
            setShowAddModal(false);
        } catch (error) {
            alert(error.response.data.message);
        }
    };

    const handleEditCourse = async () => {
        try {
            const imageUrl = await CloudinaryImage(newCourse.courseImage);
            await axios.put(
                "http://localhost:8080/course/updateCourse",
                {
                    title: newCourse.title,
                    price: newCourse.price,
                    instructorName: username,
                    description: newCourse.description,
                    courseImage: imageUrl
                },
                {
                    headers: {
                        "content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    params: { courseId: selectedCourse }
                }
            );
            setSelectedCourse(null);
            setShowEditModal(false);
        } catch (error) {
            alert(error.response.data.message);
        }
    };

    const fetChCourses = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8080/instructor/getCourses",
                {
                    headers: {
                        "content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    params: { username }
                }
            );
            setInstructorCourses(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetChCourses();
    }, [showAddModal, showEditModal]);

    return (
        <>
            <main className="p-6 flex-grow">
                <h2 className="text-2xl font-bold text-orange-600 p-4 text-center">My Courses</h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {instructorCourses.map((course) => (
                        <div key={course.courseId} className="p-4 h-full bg-orange-50 shadow-md flex flex-col justify-between gap-4 rounded-md text-center">
                            <div className="h-1/2">
                                <div className="w-full h-fit flex justify-center items-center overflow-hidden">
                                    <img src={course.courseImage} alt={course.courseName} className="max-w-full max-h-full object-contain" />
                                </div>
                                <h3 className="text-2xl text-gray-700 font-bold p-2">{course.title}</h3>
                                <p className="text-sm font-bold text-gray-600 p-2 max-h-32 overflow-y-auto">{course.description}</p>
                            </div>
                            <div className="flex flex-col">
                                <div className="flex justify-between gap-2">
                                    <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-1">Enrolled: {course.studentsEnrolled}</p>
                                    <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-1">Rating: {course.rating} ⭐</p>
                                    <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-1">Price: ${course.price}</p>
                                </div>
                                <div className="flex justify-center gap-2 pt-2">
                                    <button
                                        className="bg-orange-500 text-white p-2 rounded-md"
                                        onClick={() => { setSelectedCourse(course.courseId); setShowEditModal(true); }}
                                    >
                                        Edit Course
                                    </button>
                                    <button
                                        className="bg-green-500 text-white p-2 rounded-md"
                                        onClick={() => navigate(`/instructor/courses/${course.courseId}`)}
                                    >
                                        Enter Course
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <div className="text-center mt-4">
                <button className="bg-orange-500 text-white px-4 py-2 rounded-md flex items-center mx-auto my-2" onClick={() => setShowAddModal(true)}>
                    <PlusCircle className="mr-2" /> Add New Course
                </button>
            </div>

            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg w-96 relative">
                        <button onClick={() => setShowAddModal(false)} className="absolute top-2 right-2 text-gray-600">
                            <X size={24} />
                        </button>
                        <h2 className="text-xl font-bold mb-4">Add New Course</h2>
                        <input type="text" placeholder="Course Title" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} className="w-full p-2 border mb-2" />
                        <input type="number" placeholder="Price" value={newCourse.price} onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })} className="w-full p-2 border mb-2" />
                        <textarea placeholder="Description" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} className="w-full p-2 border mb-2 h-32 overflow-y-auto"></textarea>
                        <input type="file" accept="image/*" onChange={(e) => setNewCourse({ ...newCourse, courseImage: e.target.files[0] })} className="w-full p-2 border mb-2" />
                        <button onClick={handleAddCourse} className="bg-orange-500 text-white px-4 py-2 rounded-md w-full">Add Course</button>
                    </div>
                </div>
            )}

            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg w-96 relative">
                        <button onClick={() => { setSelectedCourse(null); setShowEditModal(false); }} className="absolute top-2 right-2 text-gray-600">
                            <X size={24} />
                        </button>
                        <h2 className="text-xl font-bold mb-4">Edit Course</h2>
                        <input type="text" placeholder="Course Title" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} className="w-full p-2 border mb-2" />
                        <input type="number" placeholder="Price" value={newCourse.price} onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })} className="w-full p-2 border mb-2" />
                        <textarea placeholder="Description" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} className="w-full p-2 border mb-2 h-32 overflow-y-auto"></textarea>
                        <input type="file" accept="image/*" onChange={(e) => setNewCourse({ ...newCourse, courseImage: e.target.files[0] })} className="w-full p-2 border mb-2" />
                        <button onClick={handleEditCourse} className="bg-orange-500 text-white px-4 py-2 rounded-md w-full">Edit Course</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default InstructorHomeBody;
