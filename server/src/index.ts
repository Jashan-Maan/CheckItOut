import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import cookieParser from "cookie-parser";

const app = express();

const PORT = port || 5000;

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

await connectDB();

app.get("/health", (req, res) => {
  res.status(200).json("Server is healthy");
});

import userRouter from "./routes/auth.routes.js";

app.use("/api/v1/auth", userRouter);

import postRouter from "./routes/post.route.js";
app.use("/api/v1/posts", postRouter);

import adminRouter from "./routes/admin.route.js";
import { port } from "./config/envConfig.js";
import { errorHandler, notFound } from "./middlewares/error.middleware.js";
app.use("/api/v1/admin", adminRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
