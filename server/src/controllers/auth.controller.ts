import type { RequestHandler } from "express";
import { cookiesOptions } from "../config/cookieConfig.js";
import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginSchema, registerSchema } from "../validators/auth.validator.js";

export const registerUser: RequestHandler = asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.message,
    });
  }

  const { name, email, password } = parsed.data;

  const createdUser = await User.create({
    name,
    email,
    password,
  });

  const { password: _password, ...updatedUser } = createdUser.toObject();

  res.status(201).json({
    success: false,
    data: updatedUser,
    message: "User is registered",
  });
});

export const loginUser: RequestHandler = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.message,
    });
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
    return;
  }

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    res.status(403).json({
      success: false,
      message: "Please Enter Correct Password",
    });
    return;
  }

  const { password: _password, ...updatedUser } = user.toObject();
  const token = user.generateToken();

  res.status(201).cookie("token", token, cookiesOptions).json({
    success: true,
    message: "user is login successfully",
    data: updatedUser,
  });
});

export const logout: RequestHandler = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  res.status(200).clearCookie("token").json({
    success: true,
    message: "Logout Successfully",
  });
});

export const getMe: RequestHandler = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return;
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
    return;
  }

  const { password: _password, ...updatedUser } = user.toObject();

  res.status(200).json({
    success: true,
    message: "User info is fetched successfully",
    data: updatedUser,
  });
});
