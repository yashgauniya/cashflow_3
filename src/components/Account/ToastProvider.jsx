
import { Toaster } from "react-hot-toast";

export const ToastProvider = () => {
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      toastOptions={{
        duration: 3000,
        style: {
          background: "#0f172a",
          color: "#fff",
          minWidth: "200px",
          padding: "15px 15px",
          borderRadius: "12px",
          fontSize: "18px", // text thoda bada
        },
      }}
    />
  );
};
