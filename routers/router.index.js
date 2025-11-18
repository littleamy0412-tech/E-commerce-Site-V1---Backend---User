import { Router } from "express";
import hashPassword from "../middlewares/middleware.hashPassword.js";
import createUser from "../controllers/controller.createUser.js";
import createValidator from "../middlewares/middleware.createValidator.js";

import loginUser from "../controllers/controller.loginUser.js";
import loginValidator from "../middlewares/middleware.loginValidator.js";

import getUsers from "../controllers/controller.getAllusers.js";
import isAdmin from "../middlewares/middleware.IsAdmin.js";

import getUser from "../controllers/controller.getUserById.js";
import deleteUser from "../controllers/controller.deleteUser.js";

import updateUserValidator from "../middlewares/middleware.updateUser.js";
import updateUser from "../controllers/controller.updateUser.js";

import changePassword from "../controllers/controller.changePassword.js";
import passwordChangeValidator from "../middlewares/middleware.changePassword.js";

import authToken from "../middlewares/middleware.hasToken.js";
import ownerOrAdmin from "../middlewares/middleware.ownerOrAdmin.js";

export function ROUTER_MODULE() {
  const router = Router();

  router.post("/register", createValidator, hashPassword, createUser);
  router.post("/login", loginValidator, loginUser);

  router.get("/users", authToken, isAdmin, getUsers);
  
  router.get("/users/:id", authToken, ownerOrAdmin, getUser);

  router.patch("/users/:id", authToken, ownerOrAdmin, updateUserValidator, updateUser);
  router.patch(
    "/users/:id/update-password",
    authToken,
    ownerOrAdmin,
    passwordChangeValidator,
    hashPassword,
    changePassword
  );

  router.delete("/users/:id", authToken, isAdmin, deleteUser);

  return router;
}
