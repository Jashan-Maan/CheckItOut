import { Schema, model, Types } from "mongoose";

interface IPost {
  author: Types.ObjectId;
  content: string;
  image?: string;
  likes: Types.ObjectId;
}

const postSchema = new Schema<IPost>(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
<<<<<<< HEAD
        ref: User,
=======
        ref: "User",
>>>>>>> refactor/typescript-migration
      },
    ],
  },
  { timestamps: true },
);

export const Post = model<IPost>("Post", postSchema);
