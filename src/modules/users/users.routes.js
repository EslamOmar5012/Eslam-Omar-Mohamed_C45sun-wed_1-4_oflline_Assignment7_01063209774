import express from "express";
import * as userController from "./users.controller.js";

const router = express.Router();

// POST /users/signup
router.post("/signup", userController.signup);

// PUT /users/:id
router.put("/:id", userController.upsertUser);

// GET /users/by-email?email=user@example.com
router.get("/by-email", userController.findByEmail);

// GET /users/:id
router.get("/:id", userController.getUser);

export default router;
