import { hash } from "bcrypt";
import { SALTROUNDS } from "../configs/dotenv.js";
async function hashPassword(req, res, next) {
  const { password, ...others } = req.body;
  const hashed = await hash(password, parseInt(SALTROUNDS));
  req.body = {
    ...others,
    password: hashed,
  };
  next();
}

export default hashPassword