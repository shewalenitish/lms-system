const nodemailer = require("nodemailer");

const sendEmail = async (email, token) => {
  console.log("📩 Verification link:");
  console.log(`http://localhost:5173/verify?token=${token}`);
};

module.exports = sendEmail;
