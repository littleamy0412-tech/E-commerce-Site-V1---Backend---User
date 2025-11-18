import { NODE_ENV } from "../configs/dotenv.js";

function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    stack: NODE_ENV === "development" ? err.stack : undefined,
  });
}

export default errorHandler;
