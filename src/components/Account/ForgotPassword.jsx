import React, { useState, useContext } from "react";
import { Mail } from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext";

export const ForgotPassword = ({ backToLogin }) => {
  const { forgotPasswordContext } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Forgot Password function
  const handleForgot = async () => {
    
    //input validation
    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Sending reset link...");

    try {
      // api function call
      const res = await forgotPasswordContext(email);

      toast.dismiss(toastId);
      toast.success(
        res?.message || "If the email exists, a reset link has been sent."
      );
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-br border border-white/10 bg-white/[0.03] backdrop-blur-xl p-4 md:p-5 shadow-xl from-[#050b1a] via-[#050b1a] to-[#020617] rounded-2xl">
      <div className="w-full max-w-md text-center">

        {/* Logo */}
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-black font-bold text-xl">
          $
        </div>

        <h1 className="text-xl font-bold text-white">Change Password</h1>

        <div className="mt-8">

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
                className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleForgot}
            disabled={loading}
            className="w-full mt-3 group cursor-pointer mr-[10px] relative h-12 px-8 rounded-xl bg_gradient text-black font-semibold inline-flex items-center justify-center gap-2 overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span className="relative z-10">
              {loading ? "Sending..." : "Send Reset Link →"}
            </span>
            <span className="absolute top-0 -left-1/2 w-1/2 h-full bg-white/40 skew-x-12 
                              group-hover:left-full transition-all duration-700"></span>
          </button>

          {/* Back to Login */}
          <p className="text-sm text-gray-400 mt-6">
            Remembered your password?{" "}
            <button
              onClick={backToLogin} 
              className="text_color_brad cursor-pointer hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
