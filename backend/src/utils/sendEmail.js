// utils/sendEmail.js
const sendEmail = async (email, token) => {
    try {
      // Use the FRONTEND_URL from environment variables
      const verifyUrl = `${process.env.FRONTEND_URL}/verify?token=${token}`;
  
      // Mock email sending: just log the link for now
      console.log("📩 Verification link:");
      console.log(verifyUrl);
  
      // Optional: real email sending with nodemailer
      // const nodemailer = require("nodemailer");
      // const transporter = nodemailer.createTransport({ ... });
      // await transporter.sendMail({
      //   from: '"LMS Portal" <noreply@lms.com>',
      //   to: email,
      //   subject: "Verify your LMS account",
      //   html: `<p>Click <a href="${verifyUrl}">here</a> to verify your account</p>`
      // });
  
    } catch (err) {
      console.error("Error sending email:", err);
    }
  };
  
  module.exports = sendEmail;
  