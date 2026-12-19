import jwt from "jsonwebtoken";

export const authenticateUSer = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      res.status(403).json("Forbidden Request");
    }

    const data = jwt.verify(token, process.env.JWT_TOKEN_SECRET);

    if (!data) {
      res.status(403).json({
        success: true,
        message: "Invalid Token Or Expired Token",
      });
    }

    req.user = data;
    next();
  } catch (error) {
    res.status(500).json({ success: true, message: "Internal Server Error" });
  }
};

export const authenticateAdmin = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      res.status(403).json("Forbidden Request, Token is not valid.");
    }

    const data = jwt.verify(token, process.env.JWT_TOKEN_SECRET);

    if (!data) {
      res.status(403).json({
        success: false,
        message: "Invalid Token Or Expired Token",
      });
    }

    if (data.role === "user") {
      res.status(403).json({
        success: false,
        message: "You didn't authorized for this request.",
      });
    }

    req.user = data;
    next();
  } catch (error) {
    res.status(500).json({ success: true, message: "Internal Server Error" });
  }
};
