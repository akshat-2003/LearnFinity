import axios from 'axios';
import Cookies from "js-cookie";
import React, { useContext, useEffect, useState } from 'react';
import Context from "../../Context/UserContext";
import usePaymentService from "../../util/PaymentService"

const StudentCartBody = () => {
    const { handlePayment } = usePaymentService();
    const { username } = useContext(Context);
    const token = Cookies.get("token");
    const [studentCart, setStudentCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [paymentResponse, setPaymentResponse] = useState(null);


    const fetchStudentCart = async () => {
        try {
            const response = await axios.get("http://localhost:8080/course/getUserCart", {
                headers: {
                    "content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                params: { username }
            });
            setStudentCart(response.data);
            calculateTotal(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const calculateTotal = (cart) => {
        const totalAmount = cart.reduce((sum, course) => sum + course.price, 0);
        setTotal(totalAmount);
    };

    const removeCourse = async (courseId) => {
        try {
            const response = await axios.delete("http://localhost:8080/course/deleteFromCartByUser", {
                headers: {
                    "content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                params: { username, courseId }
            });
            setStudentCart(response.data);
            calculateTotal(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const AfterPayment = async () => {
            if (!paymentResponse) return;

            let courseIds = studentCart.map((item) => item.courseId);
            console.log(courseIds);

            if (paymentResponse.ok) {
                try {
                    const response = await axios.post("http://localhost:8080/course/executeTransaction",
                        {
                            courseIds: courseIds
                        },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                "Authorization": `Bearer ${token}`
                            },
                            params: { username: username }
                        }
                    );

                    console.log(response);
                    if (response.status === 200) {
                        setStudentCart([]);
                        setTotal(0);
                        console.log("Transaction success");
                    } else {
                        alert("Your Payment is successful, but an error occurred on our side. Please contact support.");
                    }
                } catch (error) {
                    console.error("Transaction failed:", error.response ? error.response.data : error.message);
                    alert("Transaction failed: " + (error.response ? error.response.data : error.message));
                }
            } else {
                console.error("Failed to buy courses:", paymentResponse.statusText);
            }
        };

        AfterPayment();
    }, [paymentResponse]);



    const checkout = async () => {
        try {
            const response = await handlePayment(total);
            console.log(response);
            setPaymentResponse(response);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchStudentCart();
    }, []);

    return (
        <>
            <main className="p-6 flex-grow">
                <h2 className="text-2xl font-bold text-orange-600 p-4 text-center">My Cart</h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {studentCart.map((course) => (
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
                                    <button className="bg-orange-500 text-white p-2 rounded-md" onClick={() => removeCourse(course.courseId)}>Remove Course</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="max-w-6xl mx-auto mt-6 p-4 bg-white shadow-md rounded-md text-center">
                    <h3 className="text-xl font-bold text-gray-800">Total: ${total}</h3>
                    <button className="bg-orange-500 text-white px-6 py-2 rounded-md mt-4" onClick={checkout}>Checkout</button>
                </div>
            </main>
        </>
    );
};

export default StudentCartBody;
