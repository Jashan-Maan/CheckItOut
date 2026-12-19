import { Router } from "express";
import {
  deletePost,
  getAllUser,
  getPosts,
  updateUserStatus,
} from "../controllers/admin.controlller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/users").get(authenticateAdmin, getAllUser);

router.route("/users/:id/status").patch(authenticateAdmin, updateUserStatus);

router.route("/posts").get(authenticateAdmin, getPosts);

router.route("/posts/:id").delete(authenticateAdmin, deletePost);

export default router;
