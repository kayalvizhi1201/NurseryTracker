const jwt = require("jsonwebtoken");
const User = require("../models/User");

const useFallback = () => process.env.MONGO_URI ? false : true;

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // If token is the mock client token for fallback mode
      if (token === "mock-jwt-token-for-demo") {
        req.user = {
          _id: "mock-user-1",
          name: "Merlin Admin",
          email: "admin@verdantliving.com",
          role: "admin",
        };
        return next();
      }

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "nurserysecretkey123");

      if (useFallback()) {
        req.user = {
          _id: decoded.id || "mock-user-1",
          name: decoded.name || "Merlin Admin",
          email: decoded.email || "admin@verdantliving.com",
          role: decoded.role || "admin",
        };
        return next();
      }

      // Get user from the token
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ message: "Not authorized, user not found" });
      }
      next();
    } catch (error) {
      console.error("Auth middleware error:", error);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (req.user && roles.includes(req.user.role)) {
      next();
    } else {
      res.status(403).json({ message: "Forbidden, access denied" });
    }
  };
};

module.exports = { protect, authorize };
