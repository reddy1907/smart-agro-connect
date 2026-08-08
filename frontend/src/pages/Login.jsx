import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import api from "../utils/api";
import { showSuccessToast, showErrorToast, dismissAllToasts } from "../components/CustomToast";
import { FaEye, FaEyeSlash, FaLeaf, FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  // Clear any existing toasts when component mounts
  useEffect(() => {
    dismissAllToasts();
  }, []);

  // Get the page user was trying to access, default to dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: formData.email.toLowerCase(),
        password: formData.password,
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        
        // Clear the auth toast flag on successful login
        sessionStorage.removeItem('authToastShown');

        showSuccessToast(response.data.message || "Login successful! Welcome back.");
        navigate(from, { replace: true });
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";
      showErrorToast(errorMessage);

      // Set specific field errors if needed
      if (errorMessage.includes("email")) {
        setErrors((prev) => ({ ...prev, email: errorMessage }));
      } else if (errorMessage.includes("password")) {
        setErrors((prev) => ({ ...prev, password: errorMessage }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-dark py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Compact Header */}
        <div className="text-center mb-6 animate-fadeIn">
          <div className="flex justify-center items-center mb-3">
            <div className="bg-gradient-primary p-2 rounded-full shadow-glow-purple icon-glow">
              <FaLeaf className="h-6 w-6 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-gradient mb-1">
            AI Smart AgroConnect
          </h2>
          <p className="text-text-secondary text-base">Welcome back, Farmer!</p>
        </div>

        {/* Compact Login Card */}
        <div className="glass-card rounded-card shadow-card p-6 animate-slideUp">
          <h3 className="text-xl font-bold text-text-primary text-center mb-4">
            Sign in to your account
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-primary mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="h-4 w-4 text-text-muted" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full pl-9 pr-3 py-2.5 glass-input rounded-card text-sm ${
                    errors.email ? "border-red-500" : ""
                  }`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-text-primary mb-1"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="h-4 w-4 text-text-muted" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`block w-full pl-9 pr-10 py-2.5 glass-input rounded-card text-sm ${
                    errors.password ? "border-red-500" : ""
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center icon-glow"
                >
                  {showPassword ? (
                    <FaEyeSlash className="h-4 w-4 text-text-muted hover:text-text-primary transition-colors duration-250" />
                  ) : (
                    <FaEye className="h-4 w-4 text-text-muted hover:text-text-primary transition-colors duration-250" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2.5 px-4 border-transparent rounded-button text-sm font-semibold text-white btn-gradient shadow-glow-purple disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  "Sign In"
                )}
              </button>
            </div>
          </form>

          {/* Register Link */}
          <div className="text-center pt-3">
            <p className="text-sm text-text-secondary">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-gradient hover:opacity-80 transition duration-250"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>

        {/* Compact Footer */}
        <p className="text-center text-xs text-text-muted mt-4">
          Secure login • Your data is encrypted
        </p>
      </div>
    </div>
  );
};

export default Login;
