import { useNavigate } from "react-router-dom";

import { signOut } from "firebase/auth";

import { auth } from "../firebase";

import { Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {

  await signOut(auth);

  alert("Logout Successful ✅");

  navigate("/login");

};

return (
    <div className="min-h-screen bg-black text-white flex">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 p-6">

        <h1 className="text-2xl font-bold text-blue-500 mb-10">
          SocialSpark AI
        </h1>

        <ul className="space-y-4">

          <li className="bg-blue-600 px-4 py-3 rounded-lg">
            Dashboard
          </li>

          <Link to="/aiposts">
         <li className="hover:bg-gray-800 px-4 py-3 rounded-lg cursor-pointer">
           AI Posts
         </li>
          </Link>

          <li className="hover:bg-gray-800 px-4 py-3 rounded-lg cursor-pointer">
            Reels Ideas
          </li>

          <li className="hover:bg-gray-800 px-4 py-3 rounded-lg cursor-pointer">
            UGC Ads
          </li>

          <li className="hover:bg-gray-800 px-4 py-3 rounded-lg cursor-pointer">
            Captions
          </li>

        </ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">

        <h2 className="text-4xl font-bold mb-6">
          Welcome Back 👋
        </h2>
<button
  onClick={handleLogout}
  className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg mb-8"
>
  Logout
</button>
        <p className="text-gray-400 mb-10">
          Generate AI-powered marketing content for your business.
        </p>
        {/* Business Form */}

<div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 mb-10">

  <h3 className="text-2xl font-bold mb-6">
    Business Details
  </h3>

  <div className="grid md:grid-cols-2 gap-6">

    <input
      type="text"
      placeholder="Business Name"
      className="p-4 rounded-lg bg-black border border-gray-700"
    />

    <input
      type="text"
      placeholder="Business Type"
      className="p-4 rounded-lg bg-black border border-gray-700"
    />

    <input
      type="text"
      placeholder="Target Audience"
      className="p-4 rounded-lg bg-black border border-gray-700"
    />

    <input
      type="text"
      placeholder="City"
      className="p-4 rounded-lg bg-black border border-gray-700"
    />

  </div>

  <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">
    Save Business
  </button>

</div>
{/* AI Content Generator */}

<div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 mb-10">

  <h3 className="text-2xl font-bold mb-6">
    AI Content Generator
  </h3>

  <textarea
    placeholder="Describe your marketing content..."
    rows="5"
    className="w-full p-4 rounded-lg bg-black border border-gray-700 mb-6"
  ></textarea>

  <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">
    Generate Content
  </button>

</div>
{/* Stats Cards */}

<div className="grid md:grid-cols-3 gap-6 mb-10">

  <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
    <h3 className="text-gray-400 mb-2">
      Total Posts
    </h3>

    <p className="text-4xl font-bold">
      120
    </p>
  </div>

  <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
    <h3 className="text-gray-400 mb-2">
      Reels Generated
    </h3>

    <p className="text-4xl font-bold">
      45
    </p>
  </div>

  <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
    <h3 className="text-gray-400 mb-2">
      UGC Ads Created
    </h3>

    <p className="text-4xl font-bold">
      18
    </p>
  </div>

</div>
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-3">
              AI Posts
            </h3>

            <p className="text-gray-400">
              Generate social media posts instantly.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-3">
              Reel Ideas
            </h3>

            <p className="text-gray-400">
              Create trending reels and viral hooks.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-3">
              UGC Ads
            </h3>

            <p className="text-gray-400">
              Generate high-converting UGC ad scripts.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;