import { Link } from "react-router-dom";
import { useState } from "react";
import recipesData from "./data/recipesData";

export default function Recipes() {
    const [searchTerm, setSearchTerm] = useState("");

    // Real-time filtered recipes
    const filteredRecipes = recipesData.filter((recipe) =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="py-12 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Recipes</h1>
                            <p className="text-gray-600">Browse and search for recipes. Click one to see the details.</p>
                        </div>

                        {/* Search Input (Real-time) */}
                        <div className="flex gap-3 w-full md:w-auto">
                            <input
                                type="text"
                                placeholder="Search recipes..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400 transition"
                            />
                            <button className="px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition shadow-md">
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                {searchTerm && (
                    <p className="text-gray-600 mb-6 text-lg">
                        Found <span className="font-bold text-green-600">{filteredRecipes.length}</span> recipe{filteredRecipes.length !== 1 ? "s" : ""}
                        {searchTerm && ` for "${searchTerm}"`}
                    </p>
                )}

                {/* Grid */}
                {filteredRecipes.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-2xl text-gray-500">No recipes found for "<span className="font-bold">{searchTerm}</span>"</p>
                        <p className="text-gray-400 mt-4">Try searching for "pasta", "curry", "salad"...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredRecipes.map((recipe) => (
                            <Link
                                to={`/recipes/${recipe.id}`}
                                key={recipe.id}
                                className="block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1"
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={recipe.image}
                                        alt={recipe.title}
                                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{recipe.title}</h3>
                                    <p className="text-gray-600 mb-4 line-clamp-2">{recipe.description}</p>
                                    <span className="text-green-600 font-medium hover:underline inline-flex items-center gap-1">
                                        View details →
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}