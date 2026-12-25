import { Comment } from "../models/comment.model.js";
import { Post } from "../models/post.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createPostSchema } from "../validators/post.validator.js";

export const createPost = asyncHandler(async (req, res) => {
  const parsed = createPostSchema.safeParse(req.body);
  const { _id } = req.user;

  if (!parsed.success) {
    throw new Error(parsed.error.message);
  }

  const { content, imageUrl } = parsed.data;

  const post = await Post.create({
    author: _id,
    content: content,
    image: imageUrl ? imageUrl : "",
  });

  res.status(200).json({
    success: true,
    message: "Post is created.",
    data: post,
  });
});

export const getAllPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Posts are fetched",
    data: posts,
  });
});

export const updatePost = asyncHandler(async (req, res) => {
  const { content, imageUrl } = req.body;
  const { id } = req.params;

  if (!content && !imageUrl) {
    res.status(400).json({
      success: false,
      message: "Please provide image url or content to modify.",
    });
  }

  const updates = {};

  if (content !== undefined) {
    updates.content = content;
  }

  if (imageUrl !== undefined) {
    updates.image = imageUrl;
  }

  const updatedPost = await Post.findOneAndUpdate(
    {
      _id: id,
      author: req.user._id,
    },
    {
      $set: updates,
    },
    { new: true, runValidators: true },
  );

  res.status(200).json({
    success: true,
    message: "Post is updated",
    data: updatedPost,
  });
});

export const deletePost = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedPost = await Post.findOneAndDelete({
    _id: id,
    author: req.user._id,
  });

  res.status(200).json({
    success: true,
    message: "Post is deleted successfully",
  });
});

export const changeLike = asyncHandler(async (req, res) => {
  const { _id } = req.user;
  const { id } = req.params;

  const unliked = await Post.findOneAndUpdate(
    { _id: id, likes: _id },
    { $pull: { likes: _id } },
    { new: true },
  );
  if (unliked) {
    return res.status(200).json({
      success: true,
      message: "Post is unliked",
      data: unliked,
    });
  }

  const liked = await Post.findByIdAndUpdate(
    id,
    { $addToSet: { likes: _id } },
    { new: true },
  );

  if (!liked) {
    return res.status(404).json({
      success: false,
      message: "Post not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Post is liked",
    data: liked,
  });
});

export const getComments = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const comments = await Comment.find({ post: id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "All comments are fetched",
    data: comments,
  });
});

export const addComment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { _id } = req.user;
  const { content } = req.body;

  if (!content) {
    res.status(403).json({
      success: false,
      message: "Content is required",
    });
  }

  const comment = await Comment.create({
    post: id,
    author: _id,
    content,
  });

  res.status(200).json({
    success: true,
    message: "Comment is added",
    data: comment,
  });
});
