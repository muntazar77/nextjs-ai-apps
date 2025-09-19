"use client";
import { useState } from "react";

export default function CompletionPage() {
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const complete = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setResponse("");
        setError(null);
        try {
            const res = await fetch("/api/completion", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ prompt }),
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || "Something went wrong");
            }
            setResponse(data.text);
        } catch (error: any) {
            setError(error.message || "Something went wrong");
            console.error("Error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#343541] to-[#202123] flex items-center justify-center">
            <div className="w-full max-w-2xl h-[80vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-[#444654] bg-[#23232a]/80">
                {/* Header */}
                <div className="bg-[#343541] px-6 py-4 border-b border-[#444654]">
                    <h1 className="text-2xl font-bold text-white text-center">AI Chat Completion</h1>
                </div>
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 bg-[#23232a]">
                    {error && (
                        <div className="text-red-400 bg-red-900/30 border border-red-400 px-4 py-2 rounded-lg w-fit mx-auto">
                            {error}
                        </div>
                    )}
                    {/* User message */}
                    {prompt && (
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="rounded-full bg-[#19c37d] text-white w-10 h-10 flex items-center justify-center font-bold text-lg shadow">U</div>
                            </div>
                            <div className="bg-[#444654] text-white px-5 py-3 rounded-xl max-w-[80%] shadow whitespace-pre-wrap">
                                {prompt}
                            </div>
                        </div>
                    )}
                    {/* AI message */}
                    {isLoading ? (
                        <div className="flex items-start gap-4 animate-pulse">
                            <div className="flex-shrink-0">
                                <div className="rounded-full bg-[#10a37f] text-white w-10 h-10 flex items-center justify-center font-bold text-lg shadow">AI</div>
                            </div>
                            <div className="bg-[#343541] text-[#ececf1] px-5 py-3 rounded-xl max-w-[80%] shadow">
                                <span className="italic">Thinking...</span>
                            </div>
                        </div>
                    ) : response ? (
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="rounded-full bg-[#10a37f] text-white w-10 h-10 flex items-center justify-center font-bold text-lg shadow">AI</div>
                            </div>
                            <div className="bg-[#343541] text-[#ececf1] px-5 py-3 rounded-xl max-w-[80%] shadow whitespace-pre-wrap">
                                {response}
                            </div>
                        </div>
                    ) : null}
                </div>
                {/* Input Area */}
                <form
                    onSubmit={complete}
                    className="bg-[#343541] px-4 py-4 border-t border-[#444654] flex items-center gap-2"
                >
                    <input
                        type="text"
                        name="prompt"
                        placeholder="Send a message..."
                        className="flex-1 px-4 py-3 rounded-lg bg-[#40414f] text-white focus:outline-none focus:ring-2 focus:ring-[#19c37d] placeholder:text-[#8e8ea0] transition"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isLoading}
                        autoComplete="off"
                    />
                    <button
                        type="submit"
                        className="px-4 py-3 bg-[#19c37d] text-white rounded-lg hover:bg-[#10a37f] transition disabled:opacity-60"
                        disabled={isLoading || !prompt.trim()}
                        aria-label="Send"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
}