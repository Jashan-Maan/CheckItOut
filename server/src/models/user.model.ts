import { Schema, model, Model } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { tokenExpiry, tokenSecret } from "../config/envConfig.js";

interface IUser {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  status: "active" | "inactive";
}

interface IUserMethods {
  isPasswordCorrect(password: string): Promise<boolean>;
  generateToken(): string;
}

type UserModel = Model<IUser, {}, IUserMethods>;

const userSchema = new Schema<IUser, UserModel, IUserMethods>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      trim: true,
      required: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
      minlength: [8, "Password must be at least 8 characters long"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  // Hash the password
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = async function (
  password: string,
): Promise<boolean> {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateToken = function (): string {
  if (!tokenSecret) {
    throw new Error("JWT Secret is not defined");
  }

  return jwt.sign(
    {
      _id: this._id,
      role: this.role,
    },
    tokenSecret,
    {
      expiresIn: tokenExpiry as string,
    },
  );
};

export const User = model<IUser, UserModel>("User", userSchema);
