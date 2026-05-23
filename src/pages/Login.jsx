import { useState } from "react";

import {
  getAuth,
  signInWithEmailAndPassword
} from "firebase/auth";

import "../firebase";

import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const auth = getAuth();

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful ✅");

      navigate("/dashboard");

    } catch (error) {

      alert(error.message);

    }

  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="bg-gray-900 p-10 rounded-2xl w-full max-w-md border border-gray-800">

        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Client Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-4 rounded-lg bg-black border border-gray-700 text-white"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-4 rounded-lg bg-black border border-gray-700 text-white"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg text-white font-semibold"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;