
"use client";
import { useChat } from "@ai-sdk/react";
import { useState, useRef } from "react";
import { DefaultChatTransport } from "ai";
import Image from "next/image";

export default function MultiModalChatPage() {
    const {messages, sendMessage , status ,stop, error} = useChat({
        transport: new DefaultChatTransport({
            api: "/api/multi-modal-chat"
        })
    });
    const [input, setInput] = useState("");
    const [files, setFiles] = useState<FileList | undefined>(undefined);

    const fileInputRef = useRef<HTMLInputElement>(null);


    const handleSubmit= (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        sendMessage({text: input , files:files});
        setInput("");
        setFiles(undefined);
        if(fileInputRef.current) {
            fileInputRef.current.value = "";
        }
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
                                    case "file":
                                        if(part.mediaType?.startsWith("image/")) {
                                              <Image key={`${msg.id}-${index}`} src={part.url} alt={part.fileName ?? "Uploaded image"} width={200} height={200} className="my-2 rounded-md mx-auto"/>;
                                        }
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
                <div className="flex flex-col gap-3 ">
                   <div className="flex items-center gap-2">
                        <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">
                            {/* icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 hover:text-gray-800 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                                {files?.length ? `${files.length} file(s) selected` : "Upload Image or File"}
                        </label>
                        <input
                            id="file-upload"
                            type="file"
                            multiple
                            ref={fileInputRef}
                            className="hidden"
                            onChange={(e) => {
                               if(e.target.files) {
                                setFiles(e.target.files);
                            }
                        }} />

                    </div>
                   <div className="flex gap-2">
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
                   </div>
                </div>
        
            </form>
        </div>
    );
}
