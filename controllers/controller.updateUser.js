import User from "../models/User.model.js";

async function updateUser(req, res) {
  const userId = req.params.id;
  const updates = req.body;

  const updatedUser = await User.findByIdAndUpdate(userId, updates, {
    new: true,
    runValidators: true,
  });

  if (!updatedUser) return res.status(404).json({ message: "User not found." });

  res.status(200).json({
    message: "User updated successfully.",
    user: updatedUser,
  });
}

export default updateUser;
