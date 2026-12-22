import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { tokenSecret } from "../config/envConfig.js";

export const authenticateUSer: RequestHandler = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!tokenSecret) {
      throw new Error("JWT secret is missing");
    }

    if (typeof token !== "string") {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    const decoded = jwt.verify(token, tokenSecret);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    const user = await User.findById(decoded._id);

    if (!user || user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    req.user = {
      _id: user._id.toString(),
      role: user.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expiry token",
      });
    }
    next(error);
  }
};

export const authenticateAdmin: RequestHandler = async (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  }
  next();
};
