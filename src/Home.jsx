import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="flex-1 flex items-center justify-center px-6 py-12">
            <div className="bg-white rounded-2xl shadow-lg p-10 max-w-2xl w-full text-center">
                <p className="text-sm font-semibold text-green-600 uppercase tracking-wider mb-2">
                    Welcome
                </p>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    Discover new dishes step by step
                </h1>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    Browse curated recipes, open quick views, and dive into ingredients or cooking steps without leaving the page.
                    <br />
                    Perfect for learning the basics of React Router.
                </p>


                <Link
                    to="/recipes"
                    className="inline-block px-8 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition shadow-md"
                >
                    Explore Recipes
                </Link>
            </div>
        </div>
    );
}