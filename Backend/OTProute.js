// OTProute.js
const express = require("express");
const router = express.Router();
const twilio = require("twilio");

// Load environment variables
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH;
const twilioPhone = process.env.TWILIO_PHONE;

const client = twilio(accountSid, authToken);

// POST /otp/send
router.post("/send", async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ success: false, message: "Phone number is required" });
  }

  // Generate 6-digit OTP
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

  try {
    // Send SMS via Twilio
    await client.messages.create({
      body: `Your OTP for DIPLO-DESK login is: ${otpCode}`,
      from: twilioPhone,
      to: phone.startsWith("+") ? phone : `+91${phone}` // auto-add +91 if missing
    });

    // You may want to save OTP in DB or cache for verification
    // For demo, sending back in response (remove in production!)
    res.status(200).json({ success: true, otp: otpCode, message: "OTP sent successfully" });
  } catch (err) {
    console.error("Twilio error:", err);
    res.status(500).json({ success: false, message: "Failed to send OTP", error: err.message });
  }
});

module.exports = router;
