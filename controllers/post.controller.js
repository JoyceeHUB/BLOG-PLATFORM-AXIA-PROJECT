const Post = require("../models/post.model");
const Comment = require("../models/comment.model");



// Create a new post
const createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    const post = await Post.create({
      title,
      content,
      author: req.user._id,
    });

    res.status(201).json({ success: true, post });
  } catch (err) {
    next(err);
  }
};

// Get all posts
const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.json({ success: true, posts });
  } catch (err) {
    next(err);
  }
};

// Get single post by ID
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "username email"
    );

    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ success: true, post });
  } catch (err) {
    next(err);
  }
};

// Update post
const updatePost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Only author can update
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    post.title = title || post.title;
    post.content = content || post.content;

    await post.save();

    res.json({ success: true, post });
  } catch (err) {
    next(err);
  }
};

// Delete post
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Only author and Admins can delete posts
   if (post.author.toString() !== req.user._id.toString() &&
     req.user.role !== "admin"
   ) {
     return res.status(403).json({ message: "Unauthorized" });
   }
    await post.deleteOne();
     res.json({ success: true, message: "Post deleted" });

     await Comment.deleteMany({ post: post._id });
     await post.deleteOne();
     
  } catch (err) {
    next(err);
  }
};


module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
};
