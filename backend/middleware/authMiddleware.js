import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "express-async-handler";

export const protect = asyncHandler(async (req, res, next) => {
  console.log("--- 1. ENTERED PROTECT MIDDLEWARE ---");
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    console.log("--- 2. Found Authorization header ---");
    try {
      token = req.headers.authorization.split(" ")[1];
      console.log("--- 3. Token extracted ---");

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log(
        "--- 4. JWT verification successful. Decoded ID:",
        decoded.id
      );

      // The hang is likely happening on the next line
      req.user = await User.findById(decoded.id).select("-password");
      console.log("--- 5. User.findById successful! User found. ---");

      next();
      console.log("--- 6. next() has been called. ---");
    } catch (error) {
      console.error("--- ERROR IN PROTECT MIDDLEWARE ---", error);
      return res.status(401).json({ error: "Not authorized, token failed" });
    }
  }

  if (!token) {
    console.log("--- NO TOKEN FOUND ---");
    return res.status(401).json({ error: "Not authorized, no token" });
  }
});

// ... your adminOnly middleware
// Middleware for admin-only routes
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ error: "Not authorized as an admin" });
  }
};
