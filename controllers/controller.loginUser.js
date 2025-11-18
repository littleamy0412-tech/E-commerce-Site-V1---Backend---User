import User from "../models/User.model.js";
import jwt from "jsonwebtoken";
import { JWTSECRET } from "../configs/dotenv.js";

async function loginUser(req, res) {
    const { username, email, password } = req.body;

    const user = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Wrong password.",
      });
    }

    const payload = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    };

    const token = jwt.sign(payload, JWTSECRET, { expiresIn: "7d" });

    return res.status(200).json({
      message: "User login success.",
      token,
    });
}

export default loginUser;
