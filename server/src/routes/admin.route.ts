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

const adminRouter: Router = Router();

adminRouter.route("/users").get(authenticateUser, authenticateAdmin, getAllUser);

adminRouter
  .route("/users/:id/status")
  .patch(authenticateUser, authenticateAdmin, updateUserStatus);

adminRouter.route("/posts").get(authenticateUser, authenticateAdmin, getPosts);

adminRouter
  .route("/posts/:id")
  .delete(authenticateUser, authenticateAdmin, deletePost);

export default adminRouter;
