import axios from "axios";
import Cookies from "js-cookie";
import React, { useContext, useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Context from "../../Context/UserContext";

const StudentHomeBody = () => {
    const { username } = useContext(Context);
    const [featuredCourses, setFeaturedCourses] = useState([]);
    const [autoPlay, setAutoPlay] = useState(true);
    const token = Cookies.get('token');

    const fetchStudentCourses = async () => {
        try {
            const response = await axios.get("http://localhost:8080/student/getFeaturedCourse", {
                headers: {
                    "content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                params: { username }
            });
            setFeaturedCourses(response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Error fetching courses");
        }
    };

    const handleCart = async(courseId) => {
        try{
            console.log(courseId);
            const response = await axios.post("http://localhost:8080/course/addToCartByUser", 
                {},
                {
                    headers: {
                        "content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    params: {
                        courseId, username
                    }
                }
            );
            console.log(response.data);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        fetchStudentCourses();
    }, []);

    return (
        <main className="px-10 py-8 flex flex-col items-center justify-center flex-grow">
            <h2 className="text-2xl font-bold text-orange-600 p-4 text-center">Featured Courses</h2>
            <div 
                className="w-full max-w-3xl bg-orange-50 flex-grow flex items-center justify-center rounded-md"
                onMouseEnter={() => setAutoPlay(false)} 
                onMouseLeave={() => setAutoPlay(true)}  
            >
                <Carousel
                    showThumbs={false}
                    showIndicators={false}
                    showStatus={false}
                    showArrows={true} 
                    infiniteLoop
                    autoPlay={autoPlay} 
                    interval={3000}
                    className="w-full h-full bg-orange-50 rounded-md"
                >
                    {featuredCourses.map((course) => (
                        <div key={course.courseId} className="p-4 bg-orange-50 rounded-md text-center h-full flex flex-col justify-between gap-10">
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-col gap-1">
                                    <div className="w-full flex-1 flex justify-center items-center overflow-hidden">
                                        <img src={course.courseImage} alt={course.title} className="w-full h-full object-cover" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-600 mt-2">{course.courseName}</h3>
                                </div>
                                <div className="px-10">
                                    <p className="text-md font-semibold text-gray-700 overflow-y-auto max-h-32 mt-2">{course.description}</p>
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <div className="flex flex-col gap-1">
                                    <div className="flex justify-center gap-2">
                                        <p className="text-md font-bold bg-pink-100 text-gray-800 w-fit rounded-md p-2">Rating: {course.rating}</p>
                                        <p className="text-md font-bold bg-pink-100 text-gray-800 w-fit rounded-md p-2">Instructor: {course.instructorName}</p>
                                        <p className="text-md font-bold bg-pink-100 text-gray-800 w-fit rounded-md p-2">Price: ${course.price}</p>
                                    </div>
                                    <div className="flex justify-center">
                                        <button className="mt-2 bg-orange-500 text-white p-2 rounded-md w-fit" onClick={() => handleCart(course.courseId)}>Add To Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </Carousel>
            </div>
        </main>
    );
};

export default StudentHomeBody;
