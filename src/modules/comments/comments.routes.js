import express from "express";
import * as commentController from "./comments.controller.js";

const router = express.Router();

// POST /comments (bulk create)
router.post("/", commentController.bulkCreateComments);

// PATCH /comments/:commentId
router.patch("/:commentId", commentController.updateComment);

// POST /comments/find-or-create
router.post("/find-or-create", commentController.findOrCreateComment);

// GET /comments/search?word=example
router.get("/search", commentController.searchComments);

// GET /comments/newest/:postId
router.get("/newest/:postId", commentController.getNewestComments);

// GET /comments/details/:id
router.get("/details/:id", commentController.getCommentDetails);

export default router;
