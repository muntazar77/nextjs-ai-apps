"use client";

import { useCompletion } from "@ai-sdk/react";

export default function CompletionStreamPage() {
    const {
        completion,
        input,
        handleInputChange,
        handleSubmit,
        isLoading,
        error,
        stop,
        setInput,
    } = useCompletion({
        api: "/api/stream",
    });

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-zinc-100 to-zinc-300 dark:from-zinc-900 dark:to-zinc-800">
            <div className="flex-1 overflow-y-auto px-4 py-8 max-w-2xl mx-auto w-full">
                <div className="flex flex-col gap-6">
                    {/* User message */}
                    {input && (
                        <div className="flex justify-end">
                            <div className="bg-blue-500 text-white px-4 py-2 rounded-2xl max-w-xs shadow-md">
                                {input}
                            </div>
                        </div>
                    )}
                    {/* AI message */}
                    {completion && (
                        <div className="flex justify-start">
                            <div className="bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 px-4 py-2 rounded-2xl max-w-xs shadow-md whitespace-pre-wrap">
                                {completion}
                            </div>
                        </div>
                    )}
                    {isLoading && !completion && (
                        <div className="flex justify-start">
                            <div className="bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 px-4 py-2 rounded-2xl max-w-xs shadow-md animate-pulse">
                                Thinking...
                            </div>
                        </div>
                    )}
                    {error && (
                        <div className="text-red-500 mb-4">{error.message}</div>
                    )}
                </div>
            </div>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    setInput(""); // clear input after submission
                    handleSubmit(e);
                }}
                className="w-full max-w-2xl mx-auto px-4 py-6 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800"
            >
                <div className="flex gap-2">
                    <input
                        className="flex-1 bg-white dark:bg-zinc-800 p-3 border border-zinc-300 dark:border-zinc-700 rounded-2xl shadow focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Send a message..."
                        autoFocus
                    />
                    {isLoading ? (
                        <button
                            onClick={stop}
                            type="button"
                            className="bg-red-500 text-white px-5 py-2 rounded-2xl hover:bg-red-600 transition-colors"
                        >
                            Stop
                        </button>
                    ) : (
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-5 py-2 rounded-2xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading || !input.trim()}
                        >
                            Send
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}