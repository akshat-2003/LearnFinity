import axios from 'axios';
import Cookies from "js-cookie";
import React, { useContext, useEffect, useState } from 'react';
import Context from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";

const StudentCoursesBody = () => {
    const { username } = useContext(Context);
    const token = Cookies.get("token");
    const navigate = useNavigate();

    const [studentCourses, setStudentCourses] = useState([]);

    const fetchStudentCourses = async () => {
        try {
            const response = await axios.get("http://localhost:8080/course/getUserCourses", {
                headers: {
                    "content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                params: { username }
            });
            setStudentCourses(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchStudentCourses();
    }, []);

    const enterCourse = (courseId) => {
        navigate(`/student/courses/${courseId}`);
    };

    return (
        <>
            <main className="p-6 flex-grow">
                <h2 className="text-2xl font-bold text-orange-600 p-4 text-center">My Courses</h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {studentCourses.map((course) => (
                        <div key={course.courseId} className="p-4 h-full bg-orange-50 shadow-md flex flex-col justify-between gap-4 rounded-md text-center">
                            <div className="h-1/2">
                                <div className="w-full h-fit flex justify-center items-center overflow-hidden">
                                    <img src={course.courseImage} alt={course.courseName} className="max-w-full max-h-full object-contain" />
                                </div>
                                <h3 className="text-2xl text-gray-700 font-bold p-2">{course.title}</h3>
                                <p className="text-sm font-bold text-gray-600 p-2 max-h-32 overflow-y-auto">{course.description}</p>
                            </div>
                            <div className="flex flex-col">
                                <div className="flex justify-center flex-wrap gap-2 text-sm font-bold text-gray-800">
                                    <p className="rounded-md bg-pink-200 p-1">Enrolled: {course.studentsEnrolled}</p>
                                    <p className="rounded-md bg-pink-200 p-1">Price: ${course.price}</p>
                                    <p className="rounded-md bg-pink-200 p-1">Instructor: {course.instructorName}</p>
                                </div>
                                <div className="flex justify-center pt-2">
                                    <button className="bg-orange-500 text-white p-2 rounded-md" onClick={() => enterCourse(course.courseId)}>Enter Course</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </>
    );
};

export default StudentCoursesBody;
