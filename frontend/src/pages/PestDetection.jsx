import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaImage, FaBug } from "react-icons/fa";
import { useLanguage } from "../contexts/LanguageContext";
import { showSuccessToast, showErrorToast, dismissAllToasts } from "../components/CustomToast";

const PestDetection = () => {
  const { t } = useLanguage();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Clear any existing toasts when component mounts
  useEffect(() => {
    dismissAllToasts();
  }, []);

  // =============================
  // HANDLE IMAGE UPLOAD
  // =============================
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  // =============================
  // SEND IMAGE TO PYTHON ML API
  // =============================
  const detectDisease = async () => {
    if (!image) {
      showErrorToast("Please upload an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    setLoading(true);
    setResult(null);

    try {
      // Test connection first
      console.log("🔌 Connecting to ML service at http://localhost:5001/api/predict");
      
      const response = await axios.post(
        "http://localhost:5001/api/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 30000, // 30 second timeout
        },
      );

      console.log("✅ ML Response:", response.data);
      setResult(response.data);
      
      if (response.data.error) {
        showErrorToast(`ML Error: ${response.data.error}`);
      } else {
        showSuccessToast("Disease detected successfully");
      }
    } catch (error) {
      console.error("❌ Prediction error:", error);
      
      if (error.code === 'ECONNREFUSED') {
        showErrorToast("ML service not running. Please start Python server on port 5001");
      } else if (error.response) {
        showErrorToast(`Server error: ${error.response.status}`);
      } else if (error.request) {
        showErrorToast("No response from ML service. Check if Python server is running");
      } else {
        showErrorToast("Failed to detect disease");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass-card rounded-card p-8 w-full max-w-5xl">
        {/* ================= HEADER ================= */}
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <FaBug />
          {t("Plant Disease Detection (AI)")}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* ================= LEFT PANEL ================= */}
          <div className="glass-card p-6 rounded-card">
            <h3 className="text-lg font-semibold mb-4">{t("Upload Image")}</h3>

            <div className="space-y-4">
              <div className="border-2 border-dashed rounded-card p-6 text-center cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <FaImage className="text-4xl mx-auto mb-2" />
                  <p>{t("Click to upload image")}</p>
                  <p className="text-xs">{t("PNG / JPG only")}</p>
                </label>
              </div>

              {preview && (
                <div>
                  <p className="text-sm mb-2">{t("Preview")}</p>
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-card"
                  />
                </div>
              )}

              <button
                onClick={detectDisease}
                disabled={loading}
                className="w-full py-2 rounded-button font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="inline-block transition-all duration-300 hover:scale-110 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#ab47ff] hover:to-[#3f8cff] active:scale-95">
                  {loading ? t("Analyzing...") : t("Detect Disease")}
                </span>
              </button>
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="glass-card p-6 rounded-card">
            <h3 className="text-lg font-semibold mb-4">
              {t("Detection Result")}
            </h3>

            {!result && !loading && (
              <p className="text-center">
                {t("Upload an image and click detect")}
              </p>
            )}

            {loading && (
              <p className="text-center">{t("AI is analyzing the image...")}</p>
            )}

            {result && (
              <div className="space-y-4">
                <div className="glass-card p-4 rounded-card space-y-2">
                  <p className="text-sm text-gray-400">{t("Detected Disease")}</p>
                  <p className="text-2xl font-bold text-green-400">
                    {result.disease_name || result.disease || "Unknown"}
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-400">{t("Confidence")}:</p>
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${result.confidence_score || result.confidence || 0}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold">
                      {result.confidence_score || result.confidence || 0}%
                    </span>
                  </div>
                </div>
                
                {result.error && (
                  <div className="glass-card p-4 rounded-card bg-red-900/20 border border-red-500/30">
                    <p className="text-red-400 text-sm">Error: {result.error}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PestDetection;
