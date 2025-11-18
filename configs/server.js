import express from "express";
import cors from "cors";

import { SERVER_PORT } from "./dotenv.js";
import errorHandler from "../middlewares/middleware.errorHandler.js";

export function SERVER_MODULE(config = { port: SERVER_PORT }) {
  const app = express();
  const port = config.port;

  app.use(express.json());
  app.use(cors());
  app.use(errorHandler);

  return {
    app,
    port,
    async start() {
      app.listen(port, function () {
        console.log(`Server Running On Port:::${port}`);
      });
    },
  };
}
