import { Router } from "express";
import {
  registerUser,
  loginUser,
  logout,
  getMe,
} from "../controllers/auth.controller.js";
import { authenticateUSer } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").get(authenticateUSer, logout);
router.route("/me").get(authenticateUSer, getMe);

export default router;
