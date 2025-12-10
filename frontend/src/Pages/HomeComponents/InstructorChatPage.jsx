import Cookies from "js-cookie";
import React, { useContext, useState } from "react";
import Context from "../../Context/UserContext";

const InstructorChatPage = (props) => {
    const { setChatOpen, messages, setMessages, stompClient, selectedStudent } = props;
    const token = Cookies.get("token");
    const { username } = useContext(Context);
    const [messageInput, setMessageInput] = useState("");
    const [deleteMessage, setDeleteMessage] = useState(false);
    const [selectedMessage, setSelectedMessage] = useState("");

    const handleSendMessage = () => {
        if (stompClient && stompClient.connected && messageInput.trim() !== "") {
            const sendingMessage = {
                sender: username,
                recipient: selectedStudent.username,
                message: messageInput
            };
            stompClient.publish({
                destination: `/app/sendMessage/${username}/${selectedStudent.username}`,
                body: JSON.stringify(sendingMessage),
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });
            setMessageInput("");
        }
    };
    const handleDeletePopUp = (messageId, sender) => {
        if (sender === username) {
            setDeleteMessage(true);
            setSelectedMessage(messageId);
        }
    }
    const handleDeleteYes = () => {
        if(stompClient && stompClient.connected) {
            console.log(messages);
            stompClient.publish({
                destination: `/app/deleteMessage/${username}/${selectedStudent.username}`,
                body: selectedMessage,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            })
            setMessages(messages.filter((currentMessage) => currentMessage.messageId !== selectedMessage));
            setDeleteMessage(false);
            setSelectedMessage("");
        }
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-4 rounded-md shadow-lg w-1/3 relative">
                <button
                    className="absolute top-2 right-2 text-xl"
                    onClick={() => setChatOpen()}
                >
                    &times;
                </button>
                <h3 className="text-lg font-bold mb-2">
                    Chat with {selectedStudent.username}
                </h3>
                <div className="border p-2 rounded-md h-48 flex flex-col gap-2 overflow-y-auto">
                    {messages.map((currentMessage) => (
                        <div
                            key={currentMessage.messageId}
                            className={`p-2 rounded-md max-w-[75%] text-sm ${currentMessage.sender === username ? "bg-blue-200 self-end" : "bg-gray-100 self-start"
                                }`}
                            onClick={() => handleDeletePopUp(currentMessage.messageId, currentMessage.sender)}
                        >
                            {currentMessage.message}
                        </div>
                    ))}
                </div>
                <input
                    type="text"
                    className="border p-2 rounded-md w-full mt-2"
                    placeholder="Type your message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                />
                <button
                    className="bg-green-500 text-white p-2 rounded-md w-full mt-2"
                    onClick={handleSendMessage}
                >
                    Send
                </button>
            </div>
            {deleteMessage && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-4 rounded-md shadow-lg">
                        <p className="mb-4">Do you want to delete this message?</p>
                        <div className="flex justify-center gap-4">
                            <button className="bg-red-500 text-white p-2 w-1/2 rounded-md" onClick={handleDeleteYes}>Yes</button>
                            <button className="bg-gray-500 text-white p-2 w-1/2 rounded-md" onClick={() => { setDeleteMessage(false); setSelectedMessage("")}}>No</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InstructorChatPage;
