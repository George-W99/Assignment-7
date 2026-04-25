import { Router } from "express";
import {
  createNewUser,
  createOrUpdateUser,
  getUserByEmail,
  getUserById,
} from "./user.service.js";

const router = Router();

router.post("/signup", createNewUser);

router.put("/:id", createOrUpdateUser);

router.get("/by-email", getUserByEmail);
router.get("/:id", getUserById);

export default router;
