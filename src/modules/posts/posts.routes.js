import express from "express";
import * as postController from "./posts.controller.js";

const router = express.Router();

// POST /posts
router.post("/", postController.createPost);

// DELETE /posts/:postId
router.delete("/:postId", postController.deletePost);

// GET /posts/details
router.get("/details", postController.getPostsWithDetails);

// GET /posts/comment-count
router.get("/comment-count", postController.getPostsWithCommentCount);

export default router;
