import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-blue-500">
          SocialSpark AI
        </h1>

        <Link to="/login">
          <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg">
             Login
        </button>
      </Link>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-32 px-6">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-5xl mx-auto">
          AI Powered Social Media Marketing Platform
        </h1>

        <p className="text-gray-400 text-xl mt-6 max-w-2xl mx-auto">
          Generate Posts, Reels, UGC Ads, Captions, Hashtags and Marketing Content
          for Any Business Automatically.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-5">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold">
            Start Free
          </button>

          <button className="border border-gray-700 px-8 py-4 rounded-xl text-lg">
            Watch Demo
          </button>
        </div>

      </section>

      {/* Features Section */}
      <section className="py-20 px-8">

        <h2 className="text-4xl font-bold text-center mb-16">
          Powerful AI Marketing Tools
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4">
              AI Post Generator
            </h3>

            <p className="text-gray-400">
              Generate daily social media posts for any business automatically.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4">
              UGC Ad Creator
            </h3>

            <p className="text-gray-400">
              Create viral UGC ad scripts and promotional video ideas instantly.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4">
              Reel & Caption AI
            </h3>

            <p className="text-gray-400">
              Get trending reels ideas, captions and hashtags for Instagram growth.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;