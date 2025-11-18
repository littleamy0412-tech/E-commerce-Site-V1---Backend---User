import User from "../models/User.model.js";

async function changePassword(req, res) {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "User Id Not Specified." });

  let user = await User.findById(id);
  if (!user) return res.status(404).json({ message: "User Not Found." });

  const { oldPassword, password } = req.body;

  const isMatched = await user.comparePassword(oldPassword);

  if (!isMatched) return res.status(400).json({ message: "Wrong Password" });

  user = await User.findByIdAndUpdate(id, { password }, { new: true });

  res.status(200).json({
    message: "User Password Updated.",
    user,
  });
}

export default changePassword;
