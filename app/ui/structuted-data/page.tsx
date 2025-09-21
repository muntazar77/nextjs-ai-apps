"use client";
import { useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { recipeSchema } from "@/app/api/structured-data/schema";

export default function StructuredDataPage() {
    const [dishName, setDishName] = useState("");

    const {submit,isLoading, error,object ,stop} = useObject({
        schema:recipeSchema,
        api:"/api/structured-data"
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        submit({ dish: dishName });
        setDishName("");
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100">
            {error && <div className="mb-4 text-red-600">{error.message}</div>}

         <div className="">
               {object?.recipe && (
                <div className="bg-white shadow-lg  rounded-xl p-6 max-w-md mb-6">
                    <h2 className="text-2xl font-bold mb-4 text-purple-700">
                        {object.recipe.name}
                    </h2>
                    {object?.recipe?.ingredients&& (
                        <div className="mb-4">
                            <h3 className="text-xl font-semibold mb-2 text-purple-600">
                                Ingredients:
                            </h3>
                            <div className="grid grid-cols-1 gap-4">
                                {object.recipe.ingredients.map((ingredient, index) => (
                                    <div key={index} className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-lg ">
                                        <p className="font-medium">{ingredient?.name}</p>
                                        <p className="text-zinc-600 dark:text-zinc-400">
                                            {ingredient?.amount}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {object?.recipe?.steps &&(
                <div className="bg-white shadow-lg w-full rounded-xl p-6 max-w-md mb-6">
                    <h3 className="text-xl font-semibold mb-2 text-purple-600">
                        Steps:
                    </h3>
                    <ol className="list-decimal list-inside">
                        {object.recipe.steps.map((step, index) => (
                            <li key={index}  className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-lg">
                                {step}
                            </li>
                        ))}
                    </ol>
                </div>
            )}
         </div>


            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md my-8">
                <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">
                    AI Recipe Generator
                </h1>
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-4">
                        <input
                            className="px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                            placeholder="Enter dish name"
                            value={dishName}
                            onChange={(e) => setDishName(e.target.value)}
                        />
                      {isLoading ? (
                          <button
                            type="submit"
                            onClick={stop}
                            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition">
                           Stop
                        </button>
                      ):(
                          <button
                            type="submit"
                            disabled={isLoading || !dishName}
                            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition"
                        >
                           Generate Recipe
                        </button>
                      )
                      }
                    </div>
                </form>
            </div>
        </div>
    );
}