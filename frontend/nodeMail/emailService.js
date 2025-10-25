const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

async function sendOTP(email, otp) {
  try {
    const info = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Your Olyxee Secure OTP",
      text: `Your OTP is: ${otp}\nThis code will expire in 5 minutes.`,
    });
    console.log("OTP sent:", info.response);
  } catch (error) {
    console.error("Email send error:", error.message);
    throw error;
  }
}

module.exports = { sendOTP };
