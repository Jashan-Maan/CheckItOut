import type { CookieOptions } from "express";
import { nodeEnv } from "./envConfig.js";

const isProduction = nodeEnv === "production";

export const cookiesOptions: CookieOptions = {
  secure: isProduction,
  httpOnly: true,
  sameSite: isProduction ? "None" : "Lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};
