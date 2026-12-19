import mongoose, { Schema } from "mongoose";
import { User } from "./user.model.js";

const postSchema = new Schema(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: User,
    },
    content: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: User,
      },
    ],
  },
  { timestamps: true },
);

export const Post = mongoose.model("Post", postSchema);
