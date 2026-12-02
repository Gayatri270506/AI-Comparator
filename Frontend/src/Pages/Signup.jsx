import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

import { auth } from "../firebase";

function Signup() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const signup = async () => {

    if (!email || !password || !confirmPassword) {

      alert("Please fill all fields.");

      return;

    }

    if (password !== confirmPassword) {

      alert("Passwords do not match.");

      return;

    }

    if (password.length < 6) {

      alert("Password must be at least 6 characters.");

      return;

    }

    setLoading(true);

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account created successfully!");

      navigate("/app");

    } catch (error) {

      alert(error.message);

    }

    setLoading(false);

  };

  const googleSignup = async () => {

    try {

      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      navigate("/app");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white px-4">

      <div className="w-full max-w-md rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8">

        <h1 className="text-4xl font-bold text-center">

          🤖 AI Comparator

        </h1>

        <p className="text-center text-gray-400 mt-3">

          Create your account

        </p>

        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) => setEmail(e.target.value)}

          className="w-full mt-8 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none"

        />

        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) => setPassword(e.target.value)}

          className="w-full mt-4 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none"

        />

        <input

          type="password"

          placeholder="Confirm Password"

          value={confirmPassword}

          onChange={(e) => setConfirmPassword(e.target.value)}

          className="w-full mt-4 p-4 rounded-xl bg-slate-900 border border-white/10 outline-none"

        />

        <button

          onClick={signup}

          disabled={loading}

          className="w-full mt-6 rounded-xl bg-green-600 py-4 hover:bg-green-700 transition"

        >

          {loading ? "Creating Account..." : "Sign Up"}

        </button>

        <button

          onClick={googleSignup}

          className="w-full mt-4 rounded-xl bg-red-600 py-4 hover:bg-red-700 transition"

        >

          Continue with Google

        </button>

        <p className="text-center mt-6 text-gray-400">

          Already have an account?

          <Link

            to="/"

            className="text-blue-400 ml-2"

          >

            Login

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Signup;