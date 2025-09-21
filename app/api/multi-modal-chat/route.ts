import { streamText,convertToModelMessages ,UIMessage } from "ai";
import { openai } from "@ai-sdk/openai";
export async function POST(request: Request) {

const {messages}: { messages: UIMessage[] } = await request.json();

try{
const result = streamText({
    model: openai("gpt-4.1-nano"),
    messages: convertToModelMessages(messages)
});

    return result.toUIMessageStreamResponse();

    
} catch (error) {
    console.error("Error processing request:", error);
    return new Response("Internal Server Error", { status: 500 });
}

}