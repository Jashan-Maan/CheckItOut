import jwt from "jsonwebtoken";

export const authenticateUSer = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(403).json("Forbidden Request");
    }

    const data = jwt.verify(token, process.env.JWT_TOKEN_SECRET);

    if (!data) {
      return res.status(403).json({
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
      return res.status(403).json("Forbidden Request, Token is not valid.");
    }

    const data = jwt.verify(token, process.env.JWT_TOKEN_SECRET);

    if (!data) {
      return res.status(403).json({
        success: false,
        message: "Invalid Token Or Expired Token",
      });
    }

    if (data.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    req.user = data;
    next();
  } catch (error) {
    res.status(500).json({ success: true, message: "Internal Server Error" });
  }
};
