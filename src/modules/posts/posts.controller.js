import * as postService from "./posts.service.js";

// POST /posts
export const createPost = async (req, res) => {
  try {
    const post = await postService.createPost(req.body);
    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post,
    });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        error: "Validation error",
        details: error.errors.map((e) => e.message),
      });
    }
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// DELETE /posts/:postId
export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body; // Get userId from request body
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: "userId is required in request body",
      });
    }
    
    const result = await postService.deletePost(postId, userId);
    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    if (error.statusCode === 403) {
      return res.status(403).json({
        success: false,
        error: error.message,
      });
    }
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /posts/details
export const getPostsWithDetails = async (req, res) => {
  try {
    const posts = await postService.getPostsWithDetails();
    res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /posts/comment-count
export const getPostsWithCommentCount = async (req, res) => {
  try {
    const posts = await postService.getPostsWithCommentCount();
    res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};
