import { Router } from "express";
import * as userController from "./users.controller";

const router = Router();

router.post("/", userController.register);
router.get("/", userController.getUsers);

router.get("/:id", userController.getUser);

export default router;
