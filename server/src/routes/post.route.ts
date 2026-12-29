import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.middleware.js";
import {
  createPost,
  deletePost,
  getAllPosts,
  changeLike,
  updatePost,
  getComments,
  addComment,
} from "../controllers/post.controller.js";

const router = Router();

router.route("/").post(authenticateUser, createPost).get(getAllPosts);
router
  .route("/:id")
  .patch(authenticateUser, updatePost)
  .delete(authenticateUser, deletePost);

router.route("/:id/like").post(authenticateUser, changeLike);

router
  .route("/:id/comments")
  .get(getComments)
  .post(authenticateUser, addComment);

export default router;
