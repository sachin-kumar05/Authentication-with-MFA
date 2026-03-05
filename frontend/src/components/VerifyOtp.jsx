import "./verifyOtp.css";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api/axios";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get userId passed from Login page
  const userId = location.state?.userId;

  const [otp, setOtp] = useState("");

  // Prevent direct access to this page
  useEffect(() => {
    if (!userId) {
      navigate("/");
    }
  }, [userId, navigate]);

  const handleVerify = async () => {
    try {
      const { data } = await API.post("/auth/verify-login-mfa", {
        userId,
        token: otp
      });

      // Save token after OTP verification
      localStorage.setItem("token", data.token);
      localStorage.setItem("fullname", data.fullname);

      navigate("/welcome");

    } catch (error) {
      alert(error.response?.data?.message || "Invalid OTP");
    }
  };

  return (
  <div className="verify-container">
    <div className="verify-card">
      <h2 className="verify-title">Two-Factor Authentication 🔐</h2>
      <p className="verify-subtitle">
        Enter the 6-digit code from your Authenticator app
      </p>

      <input
        type="text"
        placeholder="Enter 6-digit OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        maxLength={6}
        className="verify-input"
      />

      <button className="verify-button" onClick={handleVerify}>
        Verify OTP
      </button>
    </div>
  </div>
);
}

export default VerifyOtp;