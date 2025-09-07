const express = require("express");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const {
  createuser,
  loginuser,
  logoutuser,
  getuser,
  updateuser,
  deleteuser,
} = require("../controllers/user.controller.");

const route = express.Router();

// Auth routes
route.post("/register", createuser);
route.post("/login", loginuser);
route.post("/logout", logoutuser);

// User management routes
route.get("/", auth, role("admin"), getuser); // only admin can get all users
route.put("/:id", auth, updateuser); // user can update self; admin can update anyone
route.delete("/:id", auth, deleteuser); // user can delete self; admin can delete anyone

module.exports = route;
