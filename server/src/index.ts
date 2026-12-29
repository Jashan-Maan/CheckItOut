// Built-in library import
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// config imports
import { port } from "./config/envConfig.js";
import { connectDB } from "./config/db.js";

// Routers
import userRouter from "./routes/auth.routes.js";
import postRouter from "./routes/post.route.js";
import adminRouter from "./routes/admin.route.js";

// Error Handling Middleware
import { errorHandler, notFound } from "./middlewares/error.middleware.js";

const PORT = port;
const app = express();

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

app.use("/api/v1/auth", userRouter);
app.use("/api/v1/posts", postRouter);
app.use("/api/v1/admin", adminRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
