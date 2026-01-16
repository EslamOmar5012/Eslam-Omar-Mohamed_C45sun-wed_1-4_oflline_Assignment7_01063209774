import * as commentService from "./comments.service.js";

// POST /comments (bulk create)
export const bulkCreateComments = async (req, res) => {
  try {
    const commentsArray = req.body.comments || req.body;
    
    if (!Array.isArray(commentsArray)) {
      return res.status(400).json({
        success: false,
        error: "Request body must contain an array of comments",
      });
    }
    
    const comments = await commentService.bulkCreateComments(commentsArray);
    res.status(201).json({
      success: true,
      message: "Comments created successfully",
      data: comments,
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

// PATCH /comments/:commentId
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: "userId is required in request body",
      });
    }
    
    if (!content) {
      return res.status(400).json({
        success: false,
        error: "content is required in request body",
      });
    }
    
    const comment = await commentService.updateComment(commentId, userId, content);
    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      data: comment,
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

// POST /comments/find-or-create
export const findOrCreateComment = async (req, res) => {
  try {
    const { comment, created } = await commentService.findOrCreateComment(req.body);
    res.status(created ? 201 : 200).json({
      success: true,
      message: created ? "Comment created" : "Comment found",
      data: comment,
      created,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /comments/search?word=example
export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;
    if (!word) {
      return res.status(400).json({
        success: false,
        error: "word query parameter is required",
      });
    }
    
    const result = await commentService.searchCommentsByWord(word);
    res.status(200).json({
      success: true,
      count: result.count,
      data: result.rows,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /comments/newest/:postId
export const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await commentService.getNewestComments(postId);
    res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /comments/details/:id
export const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await commentService.getCommentDetails(id);
    
    if (!comment) {
      return res.status(404).json({
        success: false,
        error: "Comment not found",
      });
    }
    
    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};
