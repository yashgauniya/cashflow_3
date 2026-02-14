import { Mail, User, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { signupUser } from "../../services/authService";
import { validateSignup } from "../../validation/signupValidation";
import toast from "react-hot-toast";

export const Signup = ({ backToLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // signup function call with toast
  const handleSignup = async () => {
    setErrors({});

    // Input Field validation
    const validationErrors = validateSignup({
      username,
      email,
      password,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the form errors");
      return;
    }

    setLoading(true);

    //  Show loading toast
    const toastId = toast.loading("Creating account...");

    try {
      await signupUser({
        username,
        email,
        password,
      });

      // dismiss loading
      toast.dismiss(toastId);

      //  Success toast
      toast.success("Signup successfully");

      backToLogin();

    } catch (err) {
      toast.dismiss(toastId);

      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
        toast.error("Please check your details");
      } else {
        toast.error(
          err.response?.data?.message || "Signup failed "
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br border border-white/10 bg-white/[0.03] backdrop-blur-xl p-4 md:p-5 shadow-xl from-[#050b1a] via-[#050b1a] to-[#020617] rounded-2xl">
      <div className="w-full max-w-md text-center">

        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-black font-bold text-xl">
          $
        </div>

        <h1 className="text-xl font-bold text-white">Create Your Account</h1>
        <p className="text-gray-400 mt-2">Start earning real cash today</p>

        <div className="mt-8">

          {/* Username */}
          <div className="text-left mb-3">
            <label className="block text-sm text-gray-300 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="John Doe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
            {errors.username && (
              <p className="text-red-400 text-xs mt-1">
                {errors.username[0]}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="text-left mb-3">
            <label className="block text-sm text-gray-300 mb-2">Email Address</label>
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
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">
                {errors.email[0]}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="text-left mb-3">
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 rounded-xl bg-[#050b1a] border border-white/10 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
              {showPassword ? (
                <EyeOff
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <Eye
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>

            {errors.password && (
              <ul className="text-red-400 text-xs mt-1 list-disc ml-4">
                {errors.password.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Submit */}
          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full mt-3 relative h-12 px-8 rounded-xl bg_gradient text-black font-semibold inline-flex items-center justify-center gap-2 overflow-hidden"
          >
            {loading ? "Creating Account..." : "Create Account →"}
          </button>

        </div>
      </div>
    </div>
  );
};
