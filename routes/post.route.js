const express = require("express");
const auth = require("../middleware/auth.middleware");
const role = require ("../middleware/role.middleware")
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} = require("../controllers/post.controller")



const route = express.Router();

// Create post (logged-in users only)
route.post("/", auth, createPost);

// Get all posts
route.get("/", getPosts);

// Get single post by ID
route.get("/:id", getPostById);

// Update post (only author, auth middleware needed)
route.put("/:id", auth, updatePost);

// Delete post (only author, auth middleware needed)
route.delete("/:id", auth, deletePost);

module.exports = route;
