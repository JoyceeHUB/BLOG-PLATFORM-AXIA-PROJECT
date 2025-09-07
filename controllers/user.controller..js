// controllers/user.controller.js
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// helper: sign a JWT and set it as an httpOnly cookie
const generateToken = (res, user) => {
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
};

// Register / create user
const createuser = async (req, res, next) => {
  try {
    const { name, username, email, password, ...others } = req.body;

    // guard: unique email/username will be handled by DB (and errorHandler for 11000)
    const existing = await User.findOne({ email });
    if (existing) {
      return res
        .status(400)
        .json({ message: "User already exists, please login" });
    }

    // create user - pre('save') in model will hash the password
    const user = await User.create({
      name,
      username,
      email,
      password,
      ...others,
    });

    // issue cookie
    generateToken(res, user);

    // remove password before sending
    const out = user.toObject();
    delete out.password;

    return res.status(201).json({ success: true, user: out });
  } catch (err) {
    next(err);
  }
};

// Login user
const loginuser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // If password field is select:false in model, we must explicitly select it here
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "User does not exist" });
    }

    const isValid = await user.matchPassword(password);
    if (!isValid) {
      return res.status(401).json({ message: "Wrong password" });
    }

    // generate cookie and return safe user
    generateToken(res, user);
    const out = user.toObject();
    delete out.password;
    return res.status(200).json({ success: true, user: out });
  } catch (err) {
    next(err);
  }
};

// Logout user (clear cookie)
const logoutuser = (req, res) => {
  res.clearCookie("token");
  return res.json({ success: true, message: "Logged out successfully" });
};

// Get all users (no passwords)
const getuser = async (req, res, next) => {
  try {
    const allUsers = await User.find().select("-password");
    return res.status(200).json(allUsers);
  } catch (err) {
    next(err);
  }
};

// Update user (use findById + save so pre('save') runs and password hashing is triggered)
const updateuser = async (req, res, next) => {
  try {
    const { id, password, ...others } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // if password provided, assign to doc so pre('save') hashes it
    if (password) user.password = password;

    // copy other fields
    Object.keys(others).forEach((k) => {
      user[k] = others[k];
    });

    const updated = await user.save(); // triggers pre('save')
    const out = updated.toObject();
    delete out.password;
    return res.status(200).json({ message: "user updated", updatedUser: out });
  } catch (err) {
    next(err);
  }
};

// Delete user
const deleteuser = async (req, res, next) => {
  try {
    // you can accept id via req.query or req.body depending on your route design
    const { id } = req.query;
    const deleteduser = await User.findByIdAndDelete(id);
    return res.status(200).json({ message: "deleteduser", deleteduser });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createuser,
  loginuser,
  logoutuser,
  getuser,
  updateuser,
  deleteuser,
};
