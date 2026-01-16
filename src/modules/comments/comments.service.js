import { Comment, Post, User } from "../../db/index.js";
import { Sequelize } from "sequelize";

// Bulk create comments
export const bulkCreateComments = async (commentsData) => {
  try {
    const comments = await Comment.bulkCreate(commentsData);
    return comments;
  } catch (error) {
    throw error;
  }
};

// Update comment (owner only)
export const updateComment = async (commentId, userId, content) => {
  try {
    const comment = await Comment.findByPk(commentId);
    
    if (!comment) {
      throw new Error("Comment not found");
    }
    
    // Check if requester is comment owner
    if (comment.userId !== parseInt(userId)) {
      const error = new Error("Forbidden: You are not the owner of this comment");
      error.statusCode = 403;
      throw error;
    }
    
    comment.content = content;
    await comment.save();
    return comment;
  } catch (error) {
    throw error;
  }
};

// Find or create comment
export const findOrCreateComment = async (commentData) => {
  try {
    const [comment, created] = await Comment.findOrCreate({
      where: {
        userId: commentData.userId,
        postId: commentData.postId,
        content: commentData.content,
      },
      defaults: commentData,
    });
    return { comment, created };
  } catch (error) {
    throw error;
  }
};

// Search comments by word
export const searchCommentsByWord = async (word) => {
  try {
    const { count, rows } = await Comment.findAndCountAll({
      where: {
        content: {
          [Sequelize.Op.like]: `%${word}%`,
        },
      },
    });
    return { count, rows };
  } catch (error) {
    throw error;
  }
};

// Get newest comments for post
export const getNewestComments = async (postId) => {
  try {
    const comments = await Comment.findAll({
      where: { postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });
    return comments;
  } catch (error) {
    throw error;
  }
};

// Get comment details with relations
export const getCommentDetails = async (id) => {
  try {
    const comment = await Comment.findByPk(id, {
      include: [
        {
          model: User,
        },
        {
          model: Post,
        },
      ],
    });
    return comment;
  } catch (error) {
    throw error;
  }
};
