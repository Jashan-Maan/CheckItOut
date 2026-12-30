import type { RequestHandler } from "express";
import { Post } from "../models/post.model.js";
import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllUser: RequestHandler = asyncHandler(async (_req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.status(200).json({
    success: true,
    message: "User data is fetched",
    data: users,
  });
});

export const updateUserStatus: RequestHandler = asyncHandler(
  async (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    if (typeof id !== "string") {
      res.status(400).json({
        success: false,
        message: "User id is required.",
      });
      return;
    }

    if (status !== "active" && status !== "inactive") {
      res.status(400).json({
        success: false,
        message: "Status must be either active or inactive.",
      });
      return;
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: { status } },
      { returnDocument: "after" },
    ).select("-password");

    if (!updatedUser) {
      res.status(404).json({
        success: false,
        message: "User not found.",
      });
      return;
    }

    const user = updatedUser.toObject();

    res.status(200).json({
      success: true,
      message: "user Status is updated.",
      data: user,
    });
  },
);

export const getPosts: RequestHandler = asyncHandler(async (_req, res) => {
  const posts = await Post.find();

  res.status(200).json({
    success: true,
    message: "All Posts are fetched",
    data: posts,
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

  const deletedPost = await Post.findByIdAndDelete(id);

  if (!deletedPost) {
    res.status(404).json({
      success: false,
      message: "Post not found.",
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Post is removed successfully",
  });
});
