import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./SignInForm.css";

function SignInForm() {
  const [formData, setFormData] = useState({ email: "", otp: "" });
  const [showOtp, setShowOtp] = useState(false); // to toggle OTP input
  const [message, setMessage] = useState("");
  const [timer, setTimer] = useState(0); // resend OTP cooldown
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // send OTP
  const sendOtp = async () => {
    try {
      const res = await axios.post("https://nt-backend-bm5z.onrender.com/api/auth/send-otp", {
        email: formData.email,
      });
      setShowOtp(true);
      setMessage(res.data.message);
       alert("✅ " + res.data.message);
      startTimer(60); // 60s cooldown for resend
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Error sending OTP";
    setMessage(errorMsg);
    alert("❌ " + errorMsg); // <-- show alert popup if error
    }
  };

  // start countdown
  const startTimer = (seconds) => {
    setTimer(seconds);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // submit login with OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://nt-backend-bm5z.onrender.com/api/auth/verify-otp", {
        email: formData.email,
        otp: formData.otp,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <form style={{ width: 330 }} onSubmit={handleSubmit}>
      <div style={{ marginBottom: 24 }}>
        <img src="/top.png" alt="logo" />
      </div>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Sign in</h1>
      <p style={{ color: "#888", marginBottom: 32 }}>
        Please login to continue to your account.
      </p>

      <div className="input-group">
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder=" "
          className="input-signin"
          disabled={showOtp} // prevent changing email after sending OTP
        />
        <span className="input-label">Email</span>
      </div>

      {showOtp && (
        <div className="input-group">
          <input
            type="text"
            name="otp"
            required
            value={formData.otp}
            onChange={handleChange}
            placeholder=" "
            className="input-signin"
          />
          <span className="input-label">OTP</span>
        </div>
      )}

      {!showOtp ? (
        <button type="button" style={buttonStyle} onClick={sendOtp}>
          Get OTP
        </button>
      ) : (
        <>
          <button type="submit" style={buttonStyle}>
            Sign in
          </button>
          <button
            type="button"
            style={{ ...buttonStyle, background: "#888" }}
            onClick={sendOtp}
            disabled={timer > 0}
          >
            {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
          </button>
        </>
      )}

      <p style={{ marginTop: 16, color: "red" }}>{message}</p>

      <p style={{ marginTop: 16 }}>
        Need an account?{" "}
        <Link to="/signup" style={{ color: "#2268ff" }}>
          Create one
        </Link>
      </p>
    </form>
  );
}

const buttonStyle = {
  width: "107%",
  padding: "12px",
  background: "#2268ff",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "1rem",
  cursor: "pointer",
  marginBottom: "8px",
};

export default SignInForm;
