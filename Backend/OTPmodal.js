const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  phone: { type: String, required: true },
  email: { type: String },
  otp: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 60 } // OTP auto-deletes in 60s
});

module.exports = mongoose.model("Otp", otpSchema);
