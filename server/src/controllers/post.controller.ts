import type { RequestHandler } from "express";
import { Types } from "mongoose";
import { Comment } from "../models/comment.model.js";
import { Post } from "../models/post.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createPostSchema,
  updatePostSchema,
} from "../validators/post.validator.js";

export const createPost: RequestHandler = asyncHandler(async (req, res) => {
  const parsed = createPostSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.message,
    });
  }

  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  const { content, imageUrl } = parsed.data;

  const post = await Post.create({
    author: req.user._id,
    content,
    image: imageUrl ? imageUrl : "",
  });

  res.status(200).json({
    success: true,
    message: "Post is created.",
    data: post,
  });
});

export const getAllPosts: RequestHandler = asyncHandler(async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Posts are fetched",
    data: posts,
  });
});

export const updatePost: RequestHandler = asyncHandler(async (req, res) => {
  const parsed = updatePostSchema.safeParse(req.body);
  const { id } = req.params;

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: parsed.error.message,
    });
    return;
  }

  if (typeof id !== "string") {
    res.status(400).json({
      success: false,
      message: "Post id is required.",
    });
    return;
  }

  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  const { content, imageUrl } = parsed.data;
  const updates: { content?: string; image?: string } = {};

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
    { returnDocument: "after", runValidators: true },
  );

  res.status(200).json({
    success: true,
    message: "Post is updated",
    data: updatedPost,
  });
});

export const deletePost: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    res.status(400).json({
      success: false,
      message: "Post id is required.",
    });
    return;
  }

  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  await Post.findOneAndDelete({
    _id: id,
    author: req.user._id,
  });

  res.status(200).json({
    success: true,
    message: "Post is deleted successfully",
  });
});

export const changeLike: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    res.status(400).json({
      success: false,
      message: "Post id is required.",
    });
    return;
  }

  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  const { _id } = req.user;

  const unliked = await Post.findOneAndUpdate(
    { _id: id, likes: _id },
    { $pull: { likes: _id } },
    { returnDocument: "after" },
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
    { returnDocument: "after" },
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

export const getComments: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    res.status(400).json({
      success: false,
      message: "Post id is required.",
    });
    return;
  }

  const comments = await Comment.find({
    post: new Types.ObjectId(id),
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "All comments are fetched",
    data: comments,
  });
});

export const addComment: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  if (typeof id !== "string") {
    res.status(400).json({
      success: false,
      message: "Post id is required.",
    });
    return;
  }

  if (typeof content !== "string" || content.trim().length === 0) {
    res.status(403).json({
      success: false,
      message: "Content is required",
    });
    return;
  }

  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  const comment = await Comment.create({
    post: new Types.ObjectId(id),
    author: req.user._id,
    content: content.trim(),
  });

  res.status(200).json({
    success: true,
    message: "Comment is added",
    data: comment,
  });
});
