const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Comment cannot be empty"],
      trim: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User" ,
      required: true,
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post", // which post this comment belongs to
      required: true,
    },
  },
  { timestamps: true }
);

const commentmodel = mongoose.model("Comment", commentSchema);
module.exports = commentmodel
