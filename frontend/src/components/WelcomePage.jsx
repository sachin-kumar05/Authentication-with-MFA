import './welcomePage.css'
import { useNavigate } from 'react-router-dom'
import API from "../api/axios";
import { useState } from "react";

function WelcomePage() {
  const navigate = useNavigate()
  const fullname = localStorage.getItem("fullname")
  const [qr, setQr] = useState(null);
  const [secret, setSecret] = useState("");
  const [otp, setOtp] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("fullname");
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleEnableMFA = async () => {
    const { data } = await API.post("/auth/enable-mfa");
    setQr(data.qrCode);
    setSecret(data.secret);
  };

  const handleVerifyMFA = async () => {
    await API.post("/auth/verify-mfa", {
    token: otp,
    secret
  });

  alert("MFA Enabled Successfully");
};

  return (
  <div className="container">
    <div className="card">
      <h1 className="title">Welcome Back 👋</h1>
      <p className="username">{fullname}</p>

      <div className="actions">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

        <button className="mfa-btn" onClick={handleEnableMFA}>
          Enable MFA
        </button>
      </div>

      {qr && (
        <div className="mfa-section">
          <h3>Scan QR Code</h3>
          <img src={qr} alt="QR Code" className="qr-image" />

          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="otp-input"
          />

          <button className="verify-btn" onClick={handleVerifyMFA}>
            Verify OTP
          </button>
        </div>
      )}
    </div>
  </div>
);
}

export default WelcomePage