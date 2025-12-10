import { Client } from "@stomp/stompjs";
import axios from "axios";
import Cookies from "js-cookie";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Context from "../../Context/UserContext";
import InstructorChatPage from "./InstructorChatPage";

const InstructorCourseDetails = () => {
    const { courseId } = useParams();
    const token = Cookies.get("token");
    const { username } = useContext(Context); // instructor's username

    const [course, setCourse] = useState(null);
    const [courseLoading, setCourseLoading] = useState(true);
    const [courseError, setCourseError] = useState("");

    const [enrolledStudents, setEnrolledStudents] = useState([]);
    const [studentsLoading, setStudentsLoading] = useState(true);
    const [studentsError, setStudentsError] = useState("");

    // Chat state
    const [chatOpen, setChatOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [messages, setMessages] = useState([]);
    const [stompClient, setStompClient] = useState(null);

    // Fetch course details
    useEffect(() => {
        const fetchCourseDetails = async () => {
            try {
                const response = await axios.get("http://localhost:8080/course/getCourse", {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    params: { couObjectId: courseId }
                });
                setCourse(response.data);
            } catch (err) {
                setCourseError("Failed to fetch course details.");
                console.error(err);
            } finally {
                setCourseLoading(false);
            }
        };
        fetchCourseDetails();
    }, [courseId, token]);

    useEffect(() => {
        const fetchEnrolledStudents = async () => {
            try {
                const response = await axios.get("http://localhost:8080/student/getAllUser", {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                });

                const enrolled = response.data.filter((student) =>
                    student.userCourses && student.userCourses.some((c) => c.courseId === courseId)
                );
                setEnrolledStudents(enrolled);
            } catch (err) {
                setStudentsError("Failed to fetch enrolled students.");
                console.error(err);
            } finally {
                setStudentsLoading(false);
            }
        };
        fetchEnrolledStudents();
    }, [courseId, token]);

    const connectWebSocket = (student) => {
        if (stompClient && stompClient.connected) {
            console.log("Already connected");
            return;
        }
        const client = new Client({
            webSocketFactory: () => new WebSocket("ws://localhost:8080/ws/websocket"),
            reconnectDelay: 5000,
            onConnect: () => {
                console.log("Connected via native WebSocket");
                client.subscribe(`/topic/private/${username}`, (message) => {
                    const receivedMessage = JSON.parse(message.body);
                    if ((receivedMessage.sender === student.username && receivedMessage.recipient === username) || 
                        (receivedMessage.sender === username && receivedMessage.recipient === student.username)) {
                        setMessages(receivedMessage.afterSave);
                    }
                });
                client.subscribe(`/topic/delete/${username}`, (message) => {
                    const receivedMessage = JSON.parse(message.body);
                    if ((receivedMessage.sender === student.username && receivedMessage.recipient === username) || 
                        (receivedMessage.sender === username && receivedMessage.recipient === student.username)) {
                        setMessages(receivedMessage.afterDelete);
                    }
                });
            },
            onStompError: (frame) => {
                console.error("STOMP Error:", frame);
            },
            onWebSocketError: (evt) => {
                console.error("WebSocket Error:", evt);
            }
        });
        client.activate();
        setStompClient(client);
    };

    const handleStudentClick = (student) => {
        setSelectedStudent(student);
        setChatOpen(true);
        connectWebSocket(student);
        axios
            .get(`http://localhost:8080/getMessages/${username}/${student.username}`, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            })
            .then((response) => setMessages(response.data))
            .catch((err) => console.log(err));
    };

    const handleCloseChat = () => {
        setChatOpen(false);
        setSelectedStudent(null);
        setMessages([]);
    };



    if (courseLoading) return <div>Loading course details...</div>;
    if (courseError) return <div>{courseError}</div>;
    if (!course) return <div>No course found.</div>;

    return (
        <div className="p-6 relative">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2 border p-6 rounded-md shadow-md flex flex-col items-center">
                    <img
                        src={course.courseImage}
                        alt={course.title}
                        className="w-full h-80 object-cover rounded-md shadow-sm"
                    />
                    <h2 className="text-3xl font-bold my-4 text-center">{course.title}</h2>
                    <p className="text-gray-700 mb-4 text-center">{course.description}</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-md">
                            Enrolled: {course.studentsEnrolled}
                        </span>
                        <span className="px-3 py-1 bg-green-200 text-green-800 rounded-md">
                            Rating: {course.rating} ⭐
                        </span>
                        <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-md">
                            Price: ${course.price}
                        </span>
                        <span className="px-3 py-1 bg-pink-200 text-pink-800 rounded-md">
                            Instructor: {course.instructorName || "Unknown"}
                        </span>
                    </div>
                </div>

                <div className="md:w-1/2 border p-6 rounded-md shadow-md">
                    <h3 className="text-2xl font-bold mb-4">Enrolled Students</h3>
                    {studentsLoading ? (
                        <div>Loading students...</div>
                    ) : studentsError ? (
                        <div>{studentsError}</div>
                    ) : enrolledStudents.length > 0 ? (
                        <ul className="space-y-2">
                            {enrolledStudents.map((student) => (
                                <li
                                    key={student._id}
                                    className="p-2 border rounded-md cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleStudentClick(student)}
                                >
                                    {student.username}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No students enrolled in this course.</p>
                    )}

                    {/* <div className="mt-6">
            <h3 className="text-lg font-bold text-gray-700 mb-2">Video Lectures</h3>
            <ul className="space-y-2">
              {videoLectures.map((lecture, index) => (
                <li key={index} className="p-2 bg-white shadow rounded-md">
                  {lecture}
                </li>
              ))}
            </ul>
          </div> */}
                </div>
            </div>

            {/* Render Instructor Chat Page Popup */}
            {chatOpen && selectedStudent && (
                <InstructorChatPage
                    setChatOpen={handleCloseChat}
                    messages={messages}
                    setMessages={setMessages}
                    stompClient={stompClient}
                    selectedStudent={selectedStudent}
                />
            )}
        </div>
    );
};

export default InstructorCourseDetails;
