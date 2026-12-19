import { Router } from "express";
import { authenticateUSer } from "../middlewares/auth.middleware.js";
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

router.route("/").post(authenticateUSer, createPost).get(getAllPosts);
router
  .route("/:id")
  .patch(authenticateUSer, updatePost)
  .delete(authenticateUSer, deletePost);

router.route("/:id/like").post(authenticateUSer, changeLike);

router
  .route("/:id/comments")
  .get(getComments)
  .post(authenticateUSer, addComment);

export default router;
