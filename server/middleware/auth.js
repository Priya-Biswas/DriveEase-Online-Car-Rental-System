import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.json({ success: false, message: "Not authorized" });
  }

  try {
    const userId = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });

    if (!userId) {
      return res.json({ success: false, message: "Not authorized" });
    }

    req.user = await User.findById(userId).select("-password");
    if (!req.user) {
      return res.json({ success: false, message: "Not authorized" });
    }
    next();
  } catch (error) {
    return res.json({ success: false, message: "Not authorized" });
  }
};
