const jwt = require("jsonwebtoken");
const { errorResponse } = require("../utils/apiResponse");

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json(errorResponse("No token provided", 401));
  }

  // Expect "Bearer <token>"
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json(errorResponse("Invalid token format", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id }; // Attach user info to request
    next();
  } catch (err) {
    return res
      .status(401)
      .json(errorResponse("Unauthorized - Invalid token", 401));
  }
};
