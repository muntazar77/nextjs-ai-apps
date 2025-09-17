"use client";
import { useState } from "react";

export default function CompletionPage() {
    const [prompt,setPrompt] =useState(""); //use input value
    const [response,setResponse] = useState(""); //use response value
    const [isLoading,setIsLoading] = useState(false); //loading state
    const [error,setError] = useState<string | null>(null); //error state
    const complete= async (e:React.FormEvent)=>{
        e.preventDefault();

        setIsLoading(true);
        setResponse("");
        try{
            const res = await fetch("/api/completion",{
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({prompt}),
            })
            const data = await res.json();
            if(!res.ok){
                throw new Error(data.error || "Something went wrong");
            }
            setResponse(data.text);
        }


        catch (error) {
            console.error("Error:", error);
        }
        finally {
            setIsLoading(false);
        }
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
            <div className="w-full max-w-md bg-white/10 backdrop-blur rounded-xl shadow-lg p-8">
                <h1 className="text-2xl font-bold text-white mb-6 text-center">AI Chat Completion</h1>





{error && (
  <div className="text-red-500 mb-4 px-4 py-2 bg-red-100 rounded">{error}</div>
)}
<div className="space-y-4 mb-4">
  {prompt && (
    <div className="flex items-start gap-2">
      <div className="rounded-full bg-blue-600 text-white w-8 h-8 flex items-center justify-center font-bold">U</div>
      <div className="bg-blue-100 text-gray-900 px-4 py-2 rounded-xl max-w-[80%] break-words shadow">
        {prompt}
      </div>
    </div>
  )}
  {isLoading ? (
    <div className="flex items-start gap-2 animate-pulse">
      <div className="rounded-full bg-green-600 text-white w-8 h-8 flex items-center justify-center font-bold">AI</div>
      <div className="bg-green-100 text-gray-900 px-4 py-2 rounded-xl max-w-[80%] break-words shadow">
        Loading...
      </div>
    </div>
  ) : response ? (
    <div className="flex items-start gap-2">
      <div className="rounded-full bg-green-600 text-white w-8 h-8 flex items-center justify-center font-bold">AI</div>
      <div className="bg-green-100 text-gray-900 px-4 py-2 rounded-xl max-w-[80%] break-words shadow whitespace-pre-wrap">
        {response}
      </div>
    </div>
  ) : null}
</div>









        <form onSubmit={complete} className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            name="prompt"
                            placeholder="Enter your prompt here"
                            className="flex-1 px-4 py-2 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={prompt}
                            onChange={(e)=> setPrompt(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        disabled={isLoading}
                        >
                            <span role="img" aria-label="send">💬</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}