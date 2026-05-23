import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account Created Successfully ✅");

    } catch (error) {

      alert(error.message);

    }

  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="bg-gray-900 p-10 rounded-2xl w-full max-w-md border border-gray-800">

        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Create Account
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
          onClick={handleSignup}
          className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg text-white font-semibold"
        >
          Sign Up
        </button>

      </div>

    </div>
  );
}

export default Signup;