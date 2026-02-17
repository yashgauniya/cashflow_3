import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ResetPassword } from "./auth/ResetPassword";


const ResetPasswordModalPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const email = searchParams.get("email");
  const token = searchParams.get("token");

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!email || !token) {
      toast.error("Invalid or expired reset link");
      navigate("/");
      return;
    }

    setOpen(true);
  }, [email, token, navigate]);

  const closeModal = () => {
    setOpen(false);
    navigate("/"); // modal close ke baad redirect
  };

  return (
    <>
      {open && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    {/* Overlay */}
    <div
      onClick={closeModal}
      className="absolute inset-0 bg-black/70 backdrop-blur-sm"
    />

    {/* Modal */}
    <div className="relative z-50 w-full max-w-md">
      <ResetPassword
        email={email}
        token={token}
        onClose={closeModal}
      />
    </div>
  </div>
)}

    </>
  );
};

export default ResetPasswordModalPage;
