
"use client";
import { useChat } from "@ai-sdk/react";
import { useState } from "react";

export default function ChatPage() {
    const {messages, sendMessage , status ,stop, error} = useChat();
    const [input, setInput] = useState("");

    const handleSubmit= (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        sendMessage({text: input});
        setInput("");
    }
    return (
        <div className="max-w-xl mx-auto mt-10 border border-gray-200 rounded-xl shadow-md bg-white p-6 flex flex-col min-h-[60vh]">
            {/* Here error messages will be displayed */}
        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error.message}</div>}


            {/* Here all the chat messages will be displayed */}
            <div className="flex-1 mb-5 overflow-y-auto min-h-[200px] bg-gray-50 rounded-lg p-4">
                {/* Chat messages go here */}
                {messages.map(msg => (
                    <div key={msg.id}>
                        <div>
                            {msg.role === "user" ? "You" : "AI"}</div>
                            {msg.parts.map((part ,index) => {
                                switch (part.type) {
                                    case "text":
                                        return <p key={`${msg.id}-${index}`} className={`my-2 p-2 rounded-md ${msg.role === "user" ? "bg-blue-100 text-right" : "bg-gray-200 text-left"}`}>{part.text}</p>;
                                    default:
                                        return null;
                                }
                            })}
                    </div>
                ))}
            </div>
                {(status === "submitted" || status === "streaming") && (
                    <div className="mb-4 p-3 bg-yellow-100 text-yellow-700 rounded flex justify-between items-center
                        ">
                        <span>AI is typing...</span>
                    </div>
                )}

            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    placeholder="Type your message..."
 
                    value={input}
                    className="flex-1 px-3 py-2 rounded-md border border-gray-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e)=> setInput(e.target.value)}
                />
                {status === "streaming" || status === "submitted" ? (
                    <button onClick={stop} type="button" className="px-5 py-2 rounded-md bg-red-600 text-white font-bold hover:bg-red-700 transition">
                        Stop
                    </button>
                ) :   (  <button
                    type="submit"
                    className="px-5 py-2 rounded-md bg-blue-600 text-white font-bold hover:bg-blue-700 transition"
                    disabled={status !=="ready"}
               >
                    Send
                </button>)}
        
            </form>
        </div>
    );
}
