import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <nav className="bg-white shadow-sm px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-green-600">Recipe Explorer</h2>
                    <div className="flex gap-4">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive
                                    ? "px-5 py-2 bg-green-100 text-green-700 rounded-full font-medium transition"
                                    : "px-5 py-2 text-gray-600 font-medium hover:text-gray-900 transition"
                            }
                            end
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/recipes"
                            className={({ isActive }) =>
                                isActive
                                    ? "px-5 py-2 bg-green-100 text-green-700 rounded-full font-medium transition"
                                    : "px-5 py-2 text-gray-600 font-medium hover:text-gray-900 transition"
                            }
                        >
                            Recipes
                        </NavLink>
                    </div>
                </div>
            </nav>

            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}