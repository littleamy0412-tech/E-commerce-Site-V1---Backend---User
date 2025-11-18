import User from "../models/User.model.js";

async function ownerOrAdmin(req, res, next) {
  const { id: targetUserId } = req.params;
  const currentUser = req.user;

  if (!targetUserId)
    return res.status(401).json({ message: "No User Id specified." });
  if (!currentUser)
    return res
      .status(401)
      .json({ message: "Unauthorized! No authenticated User found." });

  if (currentUser.id === targetUserId) {
    return next();
  }

  const user = await User.findById(currentUser.id).select("role");

  if (user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    message: "Access Denied. Only owner or admin can perform this action.",
  });
}

export default ownerOrAdmin;
