import React, { useState, useContext } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";
import { validateLogin } from "../../validation/loginValidation";

export const Login = ({ openForgot, openSignup }) => {

  const navigate = useNavigate();
  const { loginContext } = useContext(AuthContext);

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // error state
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    api: "",
  });

  const handleLogin = async () => {
    // reset errors
    setErrors({ email: "", password: "", api: "" });

    // frontend input validation
    const result = validateLogin({ email, password });

    if (!result.isValid) {
      setErrors({
        email: result.errors.email || "",
        password: result.errors.password || "",
        api: "",
      });
      return;
    }

    try {

      setLoading(true);
      
     // login api function call-> request send
      const response = await loginUser({ email, password });

      // response receive
      if (response.data.status) {
        const token = response.data.token;

        Cookies.set("authToken", token, {
          expires: 7,
          secure: true,
          sameSite: "Strict",
        });
          
        // context data set
        loginContext({
          username: response.data.user.username,
        });

        //  ONLY success toast
        toast.success("Login Successful");
        navigate("/dashboard");
      } else {
        setErrors({
          email: "",
          password: "",
          api: response.data.message || "Invalid email or password",
        });
      }
    } catch (error) {
      setErrors({
        email: "",
        password: "",
        api: error.response?.data?.message ||"Invalid email or password ",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="bg-gradient-to-br border border-white/10 bg-white/[0.03] backdrop-blur-xl p-4 md:p-5 shadow-xl from-[#050b1a] via-[#050b1a] to-[#020617] rounded-2xl">

        <div className="w-full max-w-md text-center">

          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-black font-bold text-xl">
            $
          </div>

          <h1 className="text-xl font-bold text-white">Welcome Back</h1>
          <p className="text-gray-400 mt-1">
            Sign in to continue earning
          </p>

          <div className="mt-8 ">

            {/* Email */}
            <div className="text-left mb-5">
              <label className="block text-sm text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type="email" placeholder="you@example.com" value={email} 
                onChange={(e) => {
                                     setEmail(e.target.value);
                                     if (errors.email) {
                                       setErrors((prev) => ({ ...prev, email: "" }));
                                     }
                          }}
                onFocus={() => {
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: "" }));
                            }
                          }}
    className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
  />

              </div>

              {/* Email error  */}
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="text-left mb-2">
              <label className="block text-sm text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input type={showPassword ? "text" : "password"} placeholder="Enter password"
  value={password}
  onChange={(e) => {
    setPassword(e.target.value);
    if (errors.password || errors.api) {
      setErrors((prev) => ({
        ...prev,
        password: "",
        api: "",
      }));
    }
  }}
  onFocus={() => {
    if (errors.password || errors.api) {
      setErrors((prev) => ({
        ...prev,
        password: "",
        api: "",
      }));
    }
  }}
  className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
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

              {/* Password / API error  */}
              {(errors.password || errors.api) && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.password || errors.api}
                </p>
              )}
            </div>

            <button
              onClick={openForgot}
              className="block text-left cursor-pointer mb-5 text-xs text-gray-400 hover:text-white transition"
            >
              Forgot Password
            </button>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full mt-3 group cursor-pointer mr-[10px] relative h-12 px-8 rounded-xl bg_gradient text-black font-semibold inline-flex items-center justify-center gap-2 overflow-hidden"
            >
              <span className="relative z-10">
                {loading ? "Signing In..." : "Sign In →"}
              </span>

              <span className="absolute top-0 -left-1/2 w-1/2 h-full bg-white/40 skew-x-12 
                              group-hover:left-full transition-all duration-700"></span>
            </button>

            <button
              className="group relative h-12 w-full px-6 rounded-xl
                        inline-flex items-center justify-center gap-3
                        border border-white/15 bg-white/[0.03]
                        text-white font-medium
                        overflow-hidden transition-all duration-300
                        hover:border-white/30
                        hover:shadow-[0_0_25px_rgba(148,163,184,0.25)] mt-3 cursor-pointer"
            >
              <span className="absolute inset-0 -translate-x-full
                          bg-gradient-to-r from-slate-300/20 via-slate-200/30 to-slate-300/20
                          transition-transform duration-500 ease-out
                          group-hover:translate-x-0"
              />
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="relative z-10 w-5 h-5"
              />
              <span className="relative z-10">
                Continue with Google
              </span>
            </button>

            <p className="text-sm text-gray-400 mt-6">
              Don&apos;t have an account?{" "}
              <button onClick={openSignup} className="text_color_brad cursor-pointer hover:underline">
                Sign up
              </button>
            </p>

          </div>
        </div>
      </section>
    </>
  );
};
