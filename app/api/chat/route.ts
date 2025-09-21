import { streamText,convertToModelMessages ,UIMessage } from "ai";
import { openai } from "@ai-sdk/openai";
export async function POST(request: Request) {

const {messages}: { messages: UIMessage[] } = await request.json();

try{
const result = streamText({
    model: openai("gpt-4.1-nano"),
    messages: [
        {
            role:"system",
            content : "You are a helpful assistant that helps people find information."
        },
        {
            role:"user",
            content:"Give me a short answer"
        },
        {
            role:"assistant",
            content:"Sure, I can help with that! What do you need assistance with?"
        },
        ...convertToModelMessages(messages)
    ]
});
// Log token usage when available
result.usage.then((usage) => {
    console.log({
        messages: messages.length,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        totalTokens: usage.totalTokens,
    });
});
    return result.toUIMessageStreamResponse();
} catch (error) {
    console.error("Error processing request:", error);
    return new Response("Internal Server Error", { status: 500 });
}

}