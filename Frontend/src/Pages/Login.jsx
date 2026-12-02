import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

import { auth } from "../firebase";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const login = async () => {

    if (!email || !password) {

      alert("Please fill all fields.");

      return;

    }

    setLoading(true);

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/app");

    } catch (error) {

      alert(error.message);

    }

    setLoading(false);

  };

  const googleLogin = async () => {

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

          Login to continue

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

        <button

          onClick={login}

          disabled={loading}

          className="w-full mt-6 rounded-xl bg-blue-600 py-4 hover:bg-blue-700 transition"

        >

          {loading ? "Logging in..." : "Login"}

        </button>

        <button

          onClick={googleLogin}

          className="w-full mt-4 rounded-xl bg-red-600 py-4 hover:bg-red-700 transition"

        >

          Continue with Google

        </button>

        <p className="text-center mt-6 text-gray-400">

          Don't have an account?

          <Link

            to="/signup"

            className="text-blue-400 ml-2"

          >

            Sign Up

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;