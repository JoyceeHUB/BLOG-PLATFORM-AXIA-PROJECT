const Comment = require("../models/comment.model");
const Post = require("../models/post.model");

// Create a new comment
const createComment = async (req, res, next) => {
  try {
    const  {postId } = req.params;
    const {content } = req.body;
       
    // Check if post exists
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = await Comment.create({
      content,
      author: req.user._id,
      post: postId,
    });

    console.log("req.body:", req.body);
    console.log("req.params:", req.params);

    res.status(201).json({ success: true, comment });
  } catch (err) {
    next(err);
  }
};

// Get all comments for a post
const getCommentsByPost = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.json({ success: true, comments });
  } catch (err) {
    next(err);
  }
};

// Update a comment
const updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) return res.status(404).json({ message: "Comment not found" });

    // Only author can update
    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    comment.content = req.body.content || comment.content;
    await comment.save();

    res.json({ success: true, comment });
  } catch (err) {
    next(err);
  }
};

// Delete a comment
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) return res.status(404).json({ message: "Comment not found" });

    // Only author can delete
    if (
      comment.author.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    await comment.deleteOne();

    res.json({ success: true, message: "Comment deleted" });
  } catch (err) {
    next(err);
  }
};

// Export all at the bottom
module.exports = {
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
};