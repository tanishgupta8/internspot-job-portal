const express = require("express");
const router = express.Router();
const User = require("../models/user");

// Check authentication status
router.get("/check", (req, res) => {
  if (req.session.user) {
    res.json({ isAuthenticated: true, user: req.session.user });
  } else {
    res.json({ isAuthenticated: false });
  }
});

// Signup Handler
router.post("/signup", async (req, res) => {
  try {
    const { username, phone, dob, gender, email, password, street, city, state, country, role } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User with this email already exists" });
    }
    
    const newUser = new User({
      username, phone, dob, gender, email, password, street, city, state, country, role
    });
    await newUser.save();
    
    // Auto-login after signup
    req.session.user = {
      id: newUser._id,
      role: newUser.role,
      email: newUser.email,
    };
    
    res.json({ 
      success: true, 
      message: "User registered successfully", 
      user: {
        id: newUser._id,
        role: newUser.role,
        email: newUser.email,
        username: newUser.username
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error saving user: " + err.message });
  }
});

// Login Handler
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }
    
    // Check password using direct comparison
    if (user.password !== password) {
      return res.status(401).json({ success: false, message: "Invalid password" });
    }
    req.session.user = {
      id: user._id,
      role: user.role,
      email: user.email,
      username: user.username
    };

    res.json({ 
      success: true, 
      message: "Login successful", 
      user: req.session.user 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// Logout Handler
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Error logging out" });
    }
    res.json({ success: true, message: "Logged out successfully" });
  });
});

module.exports = router;
