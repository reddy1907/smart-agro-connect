import React from "react";
import toast from "react-hot-toast";
import { FaTimes, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const CustomToast = ({ t, message, type }) => {
  return (
    <div
      className={`flex items-center gap-3 w-full transition-all duration-150 ${
        t.visible ? "animate-fadeIn opacity-100" : "opacity-0 scale-95"
      }`}
      style={{
        background: "#1e293b",
        color: "#f1f5f9",
        border: `1px solid ${
          type === "success"
            ? "rgba(16, 185, 129, 0.3)"
            : type === "error"
            ? "rgba(239, 68, 68, 0.3)"
            : "rgba(148, 163, 184, 0.1)"
        }`,
        borderRadius: "12px",
        padding: "16px 20px",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(12px)",
        maxWidth: "420px",
        minWidth: "300px",
      }}
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        {type === "success" && (
          <FaCheckCircle className="text-green-500 text-xl" />
        )}
        {type === "error" && (
          <FaExclamationCircle className="text-red-500 text-xl" />
        )}
      </div>

      {/* Message */}
      <div className="flex-1 text-sm leading-relaxed">{message}</div>

      {/* Close Button */}
      <button
        onClick={() => toast.dismiss(t.id)}
        className="flex-shrink-0 p-2 hover:bg-slate-700 rounded transition-colors duration-150"
        aria-label="Close notification"
      >
        <FaTimes className="text-slate-400 hover:text-white text-sm" />
      </button>
    </div>
  );
};

// Helper functions to show custom toasts
export const showSuccessToast = (message) => {
  toast.custom(
    (t) => <CustomToast t={t} message={message} type="success" />,
    {
      duration: 4000,
      position: "top-right",
    }
  );
};

export const showErrorToast = (message) => {
  toast.custom(
    (t) => <CustomToast t={t} message={message} type="error" />,
    {
      duration: 4000,
      position: "top-right",
    }
  );
};

// Utility function to dismiss all toasts
export const dismissAllToasts = () => {
  toast.dismiss();
};

export default CustomToast;
