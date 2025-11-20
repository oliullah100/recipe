import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import recipesData from "./data/recipesData.js";

export default function RecipeDetail() {
    const { id } = useParams();
    const recipe = recipesData.find(r => r.id === parseInt(id));
    const [activeTab, setActiveTab] = useState(null);

    if (!recipe) {
        return <div className="text-center py-20 text-2xl">Recipe not found!</div>;
    }

    return (
        <div className="py-12 px-6 max-w-7xl mx-auto">
            <Link to="/recipes" className="text-green-600 hover:underline mb-8 inline-block text-lg">
                ← Back
            </Link>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
                <div>
                    <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-full h-96 object-cover rounded-2xl shadow-lg"
                    />
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <p className="text-sm font-semibold text-green-600 uppercase tracking-wider">
                        Recipe #{recipe.id}
                    </p>
                    <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">{recipe.title}</h1>
                    <p className="text-gray-600 mb-8">{recipe.description}</p>

                    <div className="flex flex-wrap gap-3">
                        <button className="px-6 py-3 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition">
                            View ingredients
                        </button>
                        <button className="px-6 py-3 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition">
                            View steps
                        </button>
                        <button className="px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition shadow-md">
                            Quick view
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => setActiveTab("ingredients")}
                        className={`px-6 py-3 rounded-full font-medium transition ${activeTab === "ingredients" ? "bg-green-100 text-green-700" : "text-gray-600 hover:bg-gray-100"
                            }`}
                    >
                        Ingredients
                    </button>
                    <button
                        onClick={() => setActiveTab("steps")}
                        className={`px-6 py-3 rounded-full font-medium transition ${activeTab === "steps" ? "bg-green-100 text-green-700" : "text-gray-600 hover:bg-gray-100"
                            }`}
                    >
                        Steps
                    </button>
                </div>

                <div className="space-y-4">
                    {activeTab === null ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500 italic text-lg">
                                Choose a tab to view ingredients or steps.
                            </p>
                        </div>
                    ) : activeTab === "ingredients" ? (
                        recipe.ingredients.map((item, i) => (
                            <div key={i} className="bg-gray-50 rounded-xl px-6 py-4 text-gray-700 font-medium">
                                {item}
                            </div>
                        ))
                    ) : (
                        recipe.steps.map((step, i) => (
                            <div key={i} className="bg-gray-50 rounded-xl px-6 py-4">
                                <span className="text-green-600 font-semibold">STEP {i + 1}</span>
                                <p className="text-gray-700 mt-1">{step}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}