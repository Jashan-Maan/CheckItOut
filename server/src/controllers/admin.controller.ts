import { Post } from "../models/post.model.ts";
import { User } from "../models/user.model.ts";
import { asyncHandler } from "../utils/asyncHandler.ts";

<<<<<<< HEAD
export const getAllUser = asyncHandler(async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
=======
export const getAllUser = asyncHandler(async (req: Request, res: Response) => {
  const users = await User.find({ role: "user" });
>>>>>>> refactor/typescript-migration

  res.status(200).json({
    success: true,
    message: "User data is fetched",
    data: users,
  });
});

export const updateUserStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const { status } = req.body;
    const { id } = req.params;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: status },
      { new: true },
    );

    const user = updatedUser.toObject();
    delete user.password;

    res.status(200).json({
      success: true,
      message: "user Status is updated.",
      data: user,
    });
  },
);

export const getPosts = asyncHandler(async (req, res) => {
  const post = await Post.find();

  res.status(200).json({
    success: true,
    message: "All Posts are fetched",
    data: post,
  });
});

export const deletePost = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await Post.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: "Post is removed successfully",
  });
});
