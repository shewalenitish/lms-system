const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

exports.register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h"
    });

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      verificationToken: token,
      tokenExpiry: Date.now() + 3600000
    });

    await sendEmail(email, token);

    res.status(201).json({
      message: "Registration successful. Please verify your email."
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({
      email: decoded.email,
      verificationToken: token
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid verification link" });
    }

    if (user.tokenExpiry < Date.now()) {
      return res.status(400).json({ message: "Verification link expired" });
    }

    user.isVerified = true;
    user.verificationToken = null;
    user.tokenExpiry = null;
    await user.save();

    res.json({ message: "Email verified successfully" });
  } catch (err) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};
