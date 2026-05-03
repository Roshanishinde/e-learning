const Otp = require("./OTPmodal");

// ✅ Send OTP
exports.sendOtp = async (req, res) => {
  try {
    const { phone, email } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP in DB
    await Otp.create({ phone, email, otp });

    console.log("OTP sent:", otp); // 🔥 Later integrate with SMS/Email API
    res.json({ success: true, message: "OTP sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { phone, email, otp } = req.body;

    const record = await Otp.findOne({ phone, email, otp });
    if (!record) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    res.json({
      success: true,
      message: "OTP Verified Successfully",
      user: { phone, email }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
