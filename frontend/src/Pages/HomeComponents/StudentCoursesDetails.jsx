import { Client } from "@stomp/stompjs";
import axios from 'axios';
import Cookies from 'js-cookie';
import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Context from '../../Context/UserContext';
import ChatPage from './ChatPage';

const StudentCourseDetails = () => {
    const { courseId } = useParams();
    const token = Cookies.get("token");
    const {username} = useContext(Context);
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [chatOpen, setChatOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [stompClient, setStompClient] = useState("");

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
            } 
            catch (err) {
                setError("Failed to fetch course details.");
                console.error(err);
            } 
            finally {
                setLoading(false);
            }
        };

        fetchCourseDetails();
    }, []);

    const connectWebSocket = (instructorName) => {
        if(stompClient && stompClient.connected){
            console.log("Already Connected");
            return;
        }

        const client = new Client({
            webSocketFactory: () => new WebSocket("ws://localhost:8080/ws/websocket"),
            reconnectDelay: 5000,
            onConnect: () => {
                client.subscribe(`/topic/private/${username}`, (message) => {
                    const receivedMessage = JSON.parse(message.body);
                    if((receivedMessage.sender === instructorName && receivedMessage.recipient === username) || 
                        (receivedMessage.sender === username && receivedMessage.recipient === instructorName)){
                        setMessages(receivedMessage.afterSave);
                    }
                })
                client.subscribe(`/topic/delete/${username}`, (message) => {
                    const receivedMessage = JSON.parse(message.body);
                    if((receivedMessage.sender === instructorName && receivedMessage.recipient === username) || 
                        (receivedMessage.sender === username && receivedMessage.recipient === instructorName)){
                        setMessages(receivedMessage.afterDelete);
                    }
                })
            },
            onStompError: (frame) => {
                console.error("STOMP Error:", frame);
            }
        })
        client.activate();
        setStompClient(client);
    }

    const handleOldChats = async (instructorName) => {
        setChatOpen(true);
        connectWebSocket(instructorName);
        try {
            const response = await axios.get(`http://localhost:8080/getMessages/${username}/${course.instructorName}`, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            })
            setMessages(response.data);
        }
        catch(e){
            console.log(e);
        }
    };

    const videoLectures = [
        "Introduction to the Course",
        "Module 1: Basics",
        "Module 2: Intermediate Topics",
        "Module 3: Advanced Topics",
        "Conclusion and Next Steps"
    ];

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!course) return <div>No course found.</div>;

    return (
        <div className="grid grid-cols-2 h-screen p-6 gap-6">
            <div className="p-4 bg-orange-50 shadow-md flex flex-col justify-between gap-4 rounded-md text-center max-h-[500px]">
                <div className="flex flex-col items-center">
                    <div className="w-full h-100 flex justify-center items-center overflow-hidden">
                        <img src={course.courseImage} alt={course.title} className="w-full h-full object-cover rounded-md" />
                    </div>
                    <h3 className="text-2xl text-gray-700 font-bold p-2">{course.title}</h3>
                    <p className="text-sm font-bold text-gray-600 p-2 max-h-24 overflow-y-auto">{course.description}</p>
                </div>
                <div className="flex flex-col">
                    <div className="flex justify-center flex-row gap-2">
                        <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-2">Enrolled: {course.studentsEnrolled}</p>
                        <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-2">Rating: {course.rating} ⭐</p>
                        <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-2">Price: ${course.price}</p>
                        <p className="text-md font-bold text-gray-800 rounded-md bg-pink-200 p-2">Instructor: {course.instructorName}</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col h-full gap-4">

                <div className="bg-white shadow-md p-4 rounded-md flex flex-col gap-2">
                    <button className="bg-orange-400 text-white p-2 rounded-md" onClick={() => handleOldChats(course.instructorName)}>
                        Chat with {course.instructorName}
                    </button>
                </div>

                <div className="bg-gray-50 shadow-md p-4 rounded-md overflow-y-auto h-full">
                    <h3 className="text-lg font-bold text-gray-700 mb-2">Video Lectures</h3>
                    <ul className="space-y-2">
                        {videoLectures.map((lecture, index) => (
                            <li key={index} className="p-2 bg-white shadow rounded-md">{lecture}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {chatOpen && 
            <ChatPage 
                setChatOpen={setChatOpen} 
                messages={messages} 
                setMessages={setMessages}
                stompClient={stompClient}
                course={course}
            />}
        </div>
    );
};

export default StudentCourseDetails;
