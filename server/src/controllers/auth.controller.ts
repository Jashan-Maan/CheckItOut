import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import { cookiesOptions } from "../config/cookieConfig.js";
import type { RequestHandler } from "express";



export const registerUser: RequestHandler = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json("Name, email and password are complusory.");
  }

  if (password.length < 8) {
    res.status(400).json("Password must be 8 letter or greater.");
  }

  const createdUser = await User.create({
    name,
    email,
    password,
  });

  if (!createdUser) {
    res.status(500).json("There is a internal error, try again later.");
  }

  const updatedUser = createdUser.toObject();
  delete updatedUser.password;

  res.status(201).json({
    success: false,
    data: updatedUser,
    message: "User is registered",
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(402).json({
      success: false,
      message: "Email and Password are required",
    });
  }

  const user = await User.findOne({ email });

  const isPasswordCorrect = await user.isPasswordCorrect(password);

  if (!isPasswordCorrect) {
    return res.status(403).json({
      success: false,
      message: "Please Enter Correct Password",
    });
  }

  const updatedUser = user.toObject();
  delete updatedUser.password;

  const token = user.generateToken();

  res.status(201).cookie("token", token, cookiesOptions).json({
    success: true,
    message: "user is login successfully",
    data: updatedUser,
  });
});

export const logout = asyncHandler(async (req, res) => {
  const { _id } = req.user;

  res.status(200).clearCookie("token").json({
    success: true,
    message: "Logout Successfully",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const { _id } = req.user;

  const user = await User.findById(_id);

  const updatedUser = user.toObject();
  delete updatedUser.password;

  res.status(200).json({
    success: true,
    message: "User info is fetched successfully",
    data: updatedUser,
  });
});
