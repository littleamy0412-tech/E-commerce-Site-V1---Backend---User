import User from "../models/User.model.js";

async function deleteUser(req, res) {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "User Id not Specified.",
    });
  }

  let user = await User.findByIdAndDelete(id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found.",
    });
  }

  res.status(200).json({
    message: "User deleted Successfully",
    user,
  });
}

export default deleteUser