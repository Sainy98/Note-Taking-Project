import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios"; // install axios: npm install axios
import "./SignUpForm.css";
import { useNavigate } from "react-router-dom";

function SignUpForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    otp: "",
  });
  const [showOtp, setShowOtp] = useState(false);
  const [timer, setTimer] = useState(0); // countdown state
  const [message, setMessage] = useState("");

  // handle input change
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
       alert("✅ " + res.data.message); // <-- show alert popup
      startTimer(60); // start 60 sec cooldown
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Error sending OTP";
      setMessage(errorMsg);
      alert("❌ " + errorMsg); // <-- show alert popup if error
    }
  };

  // signup (verify OTP)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://nt-backend-bm5z.onrender.com/api/auth/verify-otp", {
        name: formData.name,
        dob: formData.dob,
        email: formData.email,
        otp: formData.otp,
      });
      setMessage("Signup successful!");
      console.log("Token:", res.data.token);
      console.log("User:", res.data.user);

      // Save token to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      setMessage(err.response?.data?.message || "Signup failed");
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

  return (
    <form style={{ width: 330 }} onSubmit={handleSubmit}>
      <div style={{ marginBottom: 24 }}>
        <img src="/top.png" alt="logo" />
      </div>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Sign up</h1>
      <p style={{ color: "#888", marginBottom: 32 }}>
        Sign up to enjoy the feature of HD
      </p>

      <div className="input-group">
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder=" "
          className="input-signup"
        />
        <span className="input-label">Your Name</span>
      </div>
      <div className="input-group">
        <input
          type="date"
          name="dob"
          required
          value={formData.dob}
          onChange={handleChange}
          placeholder=" "
          className="input-signup"
        />
        <span className="input-label">Date of Birth</span>
      </div>
      <div className="input-group">
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder=" "
          className="input-signup"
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
            className="input-signup"
          />
          <span className="input-label">OTP</span>
        </div>
      )}

      {!showOtp ? (
        <button
          type="button"
          style={buttonStyle}
          onClick={sendOtp}
        >
          Get OTP
        </button>
      ) : (
        <>
          <button type="submit" style={buttonStyle}>
            Sign up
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
        Already have an account??{" "}
        <Link to="/signin" style={{ color: "#2268ff" }}>
          Sign in
        </Link>
      </p>
    </form>
  );
}

const buttonStyle = {
  width: "100%",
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

export default SignUpForm;
