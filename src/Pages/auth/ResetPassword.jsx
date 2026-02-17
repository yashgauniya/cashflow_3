import React, { useState } from "react";
import { Lock, Eye, EyeOff, X } from "lucide-react";
import toast from "react-hot-toast";
import { validateResetPassword } from "../../validation/resetPasswordValidation";
import { resetPasswordUser } from "../../services/authService";

export const ResetPassword = ({ email, token, onClose }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleResetPassword = async () => {
    setErrors({ password: "", confirmPassword: "" });

    const result = validateResetPassword({ password, confirmPassword });

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    try {
      setLoading(true);

      const data = await resetPasswordUser({
        email,
        token,
        password,
        password_confirmation: confirmPassword,
      });

      console.log("RESET PASSWORD RESPONSE:", data);

      toast.success(data.message || "Password reset successful");

      onClose?.(); // close modal after success
    } catch (error) {
      console.log("RESET PASSWORD ERROR:", error.response?.data);

      const backendErrors = error.response?.data?.errors;

      if (backendErrors?.password?.length) {
        setErrors({
          password: backendErrors.password[0],
          confirmPassword: "",
        });
      }

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-3">
      <section className="
        relative w-full max-w-md
        bg-gradient-to-br from-[#050b1a] via-[#050b1a] to-[#020617]
        border border-white/10 bg-white/[0.03] backdrop-blur-xl
        rounded-2xl shadow-xl
        p-5 sm:p-6
      ">

        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-white transition"
        >
          <X size={22} />
        </button>

        <div className="text-center mt-2">
          <h1 className="text-xl font-bold text-white">
            Reset Password
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Create a strong new password
          </p>
        </div>

        <div className="mt-7">

          {/* New Password */}
          <div className="mb-5 text-left">
            <label className="block text-sm text-gray-300 mb-2">
              New Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((p) => ({ ...p, password: "" }));
                  }
                }}
                placeholder="Enter new password"
                className="w-full h-12 rounded-xl bg-[#050b1a]
                border border-white/10 pl-11 pr-11
                text-white placeholder-gray-500
                focus:outline-none focus:border-cyan-400"
              />

              {showPassword ? (
                <EyeOff
                  onClick={() => setShowPassword(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                  text-gray-400 w-5 h-5 cursor-pointer"
                />
              ) : (
                <Eye
                  onClick={() => setShowPassword(true)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                  text-gray-400 w-5 h-5 cursor-pointer"
                />
              )}
            </div>

            {errors.password && (
              <p className="mt-1 text-xs text-red-400">
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6 text-left">
            <label className="block text-sm text-gray-300 mb-2">
              Confirm Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) {
                    setErrors((p) => ({ ...p, confirmPassword: "" }));
                  }
                }}
                placeholder="Confirm password"
                className="w-full h-12 rounded-xl bg-[#050b1a]
                border border-white/10 pl-11 pr-11
                text-white placeholder-gray-500
                focus:outline-none focus:border-cyan-400"
              />

              {showConfirm ? (
                <EyeOff
                  onClick={() => setShowConfirm(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                  text-gray-400 w-5 h-5 cursor-pointer"
                />
              ) : (
                <Eye
                  onClick={() => setShowConfirm(true)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                  text-gray-400 w-5 h-5 cursor-pointer"
                />
              )}
            </div>

            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-400">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            onClick={handleResetPassword}
            disabled={loading}
            className="w-full h-12 rounded-xl bg_gradient
            text-black font-semibold"
          >
            {loading ? "Sending..." : "Reset Password →"}
          </button>
        </div>
      </section>
    </div>
  );
};
