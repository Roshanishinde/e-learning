import React, { useState } from "react";
import axios from "axios";
import "./Login.css";
import bannerImage from "../Assets/Css/Images/e_learning8.png";

function Login({ onClose, onLogin }) {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otpInputs, setOtpInputs] = useState(["", "", "", "", "", ""]);
  const [generatedOtp, setGeneratedOtp] = useState(""); // ✅ FIX: Added
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1: Request OTP
  const handleRequestOtp = () => {
    if (mobile.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);

    // Demo OTP (replace with backend API in production)
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);
    setStep(2);
    setError("");
    setLoading(false);
    alert(`Demo OTP: ${otpCode}`); // 👀 for demo only
  };

  // Step 2: OTP input
  const handleOtpChange = (value, index) => {
    if (/^\d*$/.test(value)) {
      const updatedOtp = [...otpInputs];
      updatedOtp[index] = value;
      setOtpInputs(updatedOtp);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleVerifyOtp = () => {
    const enteredOtp = otpInputs.join("");
    if (enteredOtp === generatedOtp) {
      setStep(3);
      setError("");
    } else {
      setError("Invalid OTP. Try again!");
    }
  };

  // Step 3: Register User
const handleRegistration = async () => {
  if (!name || !email) {
    setError("Please enter your name and email");
    return;
  }
  try {
    setLoading(true);
    const res = await axios.post("http://localhost:8000/registration/register", {
      fullName: name,   // ✅ FIXED
      email,
      phone: mobile,    // ✅ FIXED
    });

    if (res.data.success) {
      const userData = res.data.user;
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", userData.fullName); // ✅ use fullName
      localStorage.setItem("userData", JSON.stringify(userData));

      if (onLogin) onLogin(userData);
      onClose();
    } else {
      setError(res.data.message || "Registration failed");
    }
  } catch (err) {
    setError("Server error. Try again later.");
    console.error(err);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="modal-overlay">
      <div className="login-modal-container shadow">
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="login-modal-content row">

          {/* Left Section */}
          <div className="col-md-6 modal-left p-4 d-flex flex-column align-items-center justify-content-center text-center" style={{ backgroundColor: "#f0f4ff" }}>
            <h2 className="mb-3">
              Welcome to <br /><strong>DIPLO-DESK</strong>
            </h2>
            <p className="mb-4">India’s most trusted learning platform</p>
            <img src={bannerImage} alt="Illustration" style={{ maxWidth: "100%", height: "auto" }} />
          </div>

          {/* Right Section */}
          <div className="col-md-6 modal-right p-4">

            {/* Step 1: Request OTP */}
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); handleRequestOtp(); }}>
                <h4>Login / Register</h4>
                <p className="small">Enter your mobile number</p>
                <div className="d-flex mb-3">
                  <select className="form-select me-2" style={{ width: "90px" }}>
                    <option value="+91">+91</option>
                  </select>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="E.g. 9359490835"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>
                {error && <p className="text-danger small">{error}</p>}
                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "Requesting..." : "Request OTP"}
                </button>
              </form>
            )}

            {/* Step 2: Verify OTP */}
            {step === 2 && (
              <form onSubmit={(e) => { e.preventDefault(); handleVerifyOtp(); }}>
                <h4>Enter OTP</h4>
                <p>OTP sent to +91 {mobile}</p>
                <div className="d-flex justify-content-between mb-3">
                  {otpInputs.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      className="otp-box"
                      value={digit}
                      maxLength="1"
                      onChange={(e) => handleOtpChange(e.target.value, index)}
                    />
                  ))}
                </div>
                {error && <p className="text-danger small">{error}</p>}
                <button type="submit" className="btn btn-success w-100" disabled={loading}>
                  {loading ? "Verifying..." : "Verify & Proceed"}
                </button>
              </form>
            )}

            {/* Step 3: Registration */}
            {step === 3 && (
              <form onSubmit={(e) => { e.preventDefault(); handleRegistration(); }}>
                <h4>Complete Your Registration</h4>
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="email"
                  className="form-control mb-2"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {error && <p className="text-danger small">{error}</p>}
                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "Submitting..." : "Submit & Continue"}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
