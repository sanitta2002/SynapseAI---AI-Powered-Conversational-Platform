import { Router } from "express";
import { UserController } from "../controllers/UserController";

export const userRoutes = (userController: UserController): Router => {
  const router = Router();

  router.post("/register", (req, res) => userController.register(req, res));

  router.post("/login", (req, res) => userController.Login(req, res));

  return router;
};
