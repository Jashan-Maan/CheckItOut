import mongoose, { Schema } from "mongoose";
import { Post } from "./post.model.js";
import { User } from "./user.model.js";

const commentSchema = new Schema(
  {
    post: {
      type: Schema.Types.ObjectId,
      ref: Post,
      required: true,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: User,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const Comment = mongoose.model("Comment", commentSchema);
