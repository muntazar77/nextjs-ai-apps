import { streamObject } from "ai";
import {openai} from "@ai-sdk/openai"
import { recipeSchema } from "./schema";


export async function POST(req :Request){
try{

    const {dish} = await req.json();

    const result = streamObject({
        model: openai("gpt-4.1-nano"),
        schema: recipeSchema,
        prompt: `Generate a recipe for the dish: ${dish}`

    })
    return result.toTextStreamResponse();
}catch(error){
    console.log(error);
    return new Response("Internal Server Error", {status:500} );
}
}