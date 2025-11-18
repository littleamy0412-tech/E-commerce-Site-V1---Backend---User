import User from "../models/User.model.js";

async function getUser(req, res) {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      message: "No User Id Specified.",
    });
  }

  let user = await User.findById(id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found.",
    });
  }

  user = user.toObject();
  delete user.password;
  delete user.createdAt;
  delete user.updatedAt;
  delete user.__v;
  delete user._id;

  res.status(200).json({
    message: "User Found.",
    user,
  });
}

export default getUser;
