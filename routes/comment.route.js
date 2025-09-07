const express = require("express");
const auth = require("../middleware/auth.middleware");

const {
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
} = require("../controllers/comment.controller"); 

const route = express.Router();

// Create comment (logged-in users only)
route.post("/:postId", auth, createComment);

// Get all comments for a post
route.get("/:postId", getCommentsByPost);

// Update comment (only author or admin, enforced in controller)
route.put("/:id", auth, updateComment);

// Delete comment (only author or admin, enforced in controller)
route.delete("/:id", auth, deleteComment);

module.exports = route;

