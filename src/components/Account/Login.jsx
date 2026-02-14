import React, { useState, useContext } from "react"; // 🔹 useContext add kiya
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext"; // 🔹 Context import kiya

export const Login = ({ openForgot, openSignup }) => {
  const navigate = useNavigate();
  const { loginContext } = useContext(AuthContext); // 🔹 Context se function nikala

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Login Function
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({
        email: email,
        password: password,
      });

      if (response.data.status) {
        const token = response.data.token;

        // Token ko cookie me store karo
        Cookies.set("authToken", token, {
          expires: 7, // 7 days
          secure: true,
          sameSite: "Strict",
        });

        // 🔹 Username ko global state (Context) mein save karo
        loginContext({ username: response.data.user.username });

        console.log(`username is:`, response.data.user.username);

        toast.success("Login Successful ");
        console.log(response.data);

        //  Dashboard pe redirect
        navigate("/dashboard");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Login error is : ", error);
      toast.error("Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-br border border-white/10 bg-white/[0.03] backdrop-blur-xl p-4 md:p-5 shadow-xl from-[#050b1a] via-[#050b1a] to-[#020617] rounded-2xl">
      <div className="w-full max-w-md text-center">
        <h1 className="text-xl font-bold text-white">Welcome Back</h1>

        {/* Email */}
        <div className="text-left mb-5">
          <label className="block text-sm text-gray-300 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white"
            />
          </div>
        </div>

        {/* Password */}
        <div className="text-left mb-5">
          <label className="block text-sm text-gray-300 mb-2">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white"
            />

            {showPassword ? (
              <EyeOff
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <Eye
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full h-12 rounded-xl bg-cyan-400 text-black font-semibold mt-3"
        >
          {loading ? "Signing In..." : "Sign In →"}
        </button>

        {/* Signup */}
        <p className="text-sm text-gray-400 mt-6">
          Don&apos;t have an account?{" "}
          <button
            onClick={openSignup}
            className="text-cyan-400 hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </section>
  );
};