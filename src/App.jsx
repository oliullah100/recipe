
function App() {

  return (
    <>
      {/* Full-screen background */}
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navbar */}
        <nav className="bg-white shadow-sm px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <h2 className="text-xl font-semibold text-green-600">Recipe Explorer</h2>
            <div className="flex gap-4">
              <button className="px-5 py-2 bg-green-100 text-green-700 rounded-full font-medium hover:bg-green-200 transition">
                Home
              </button>
              <button className="px-5 py-2 text-gray-600 font-medium hover:text-gray-900 transition">
                Recipes
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content - Centered Card */}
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

            {/* Explore Button */}
            <button className="px-8 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition shadow-md">
              Explore Recipes
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
