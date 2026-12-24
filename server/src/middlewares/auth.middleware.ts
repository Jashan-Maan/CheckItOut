import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { tokenSecret } from "../config/envConfig.js";

if (!tokenSecret) {
  throw new Error("JWT secret is missing");
}
const secret: string = tokenSecret;

export const authenticateUser: RequestHandler = async (req, res, next) => {
  try {
    const token: unknown = req.cookies?.token;

    if (typeof token !== "string" || !token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    const decoded = jwt.verify(token, secret);

    if (typeof decoded === "string" || typeof decoded._id !== "string") {
      res.status(401).json({ success: false, message: "Invalid token" });
      return;
    }

    const user = await User.findById(decoded._id);

    if (!user) {
      res
        .status(401)
        .json({ success: false, message: "Authentication required" });
      return;
    }

    if (user.status !== "active") {
      res
        .status(403)
        .json({ success: false, message: "Account is not active" });
      return;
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
