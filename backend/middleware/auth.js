const jwt = require("jsonwebtoken");
const redisClient = require("../config/redis");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const redisToken = await redisClient.get(`session:${decoded.id}`);

    if (!redisToken || redisToken !== token) {
      return res.status(401).json({ message: "Login expired" });
    }

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
