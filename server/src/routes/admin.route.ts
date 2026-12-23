import { Router } from "express";
import {
  deletePost,
  getAllUser,
  getPosts,
  updateUserStatus,
} from "../controllers/admin.controller.js";
import {
  authenticateAdmin,
  authenticateUser,
} from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/users").get(authenticateUser, authenticateAdmin, getAllUser);

router
  .route("/users/:id/status")
  .patch(authenticateUser, authenticateAdmin, updateUserStatus);

router.route("/posts").get(authenticateUser, authenticateAdmin, getPosts);

router
  .route("/posts/:id")
  .delete(authenticateUser, authenticateAdmin, deletePost);

export default router;
