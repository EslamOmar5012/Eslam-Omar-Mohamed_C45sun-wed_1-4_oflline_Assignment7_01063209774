import { Post, Comment, User } from "../../db/index.js";
import { Sequelize } from "sequelize";

// Create post
export const createPost = async (postData) => {
  try {
    // Use new Post() then save()
    const post = new Post(postData);
    await post.save();
    return post;
  } catch (error) {
    throw error;
  }
};

// Delete post (owner only)
export const deletePost = async (postId, userId) => {
  try {
    const post = await Post.findByPk(postId);
    
    if (!post) {
      throw new Error("Post not found");
    }
    
    // Check if requester is post owner
    if (post.userId !== parseInt(userId)) {
      const error = new Error("Forbidden: You are not the owner of this post");
      error.statusCode = 403;
      throw error;
    }
    
    await post.destroy();
    return { message: "Post deleted successfully" };
  } catch (error) {
    throw error;
  }
};

// Get posts with details
export const getPostsWithDetails = async () => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"], // Only id and title
      include: [
        {
          model: User,
          attributes: ["id", "name"], // Only id and name
        },
        {
          model: Comment,
          attributes: ["id", "content"], // Only id and content
        },
      ],
    });
    return posts;
  } catch (error) {
    throw error;
  }
};

// Get posts with comment count
export const getPostsWithCommentCount = async () => {
  try {
    const posts = await Post.findAll({
      include: [
        {
          model: Comment,
          attributes: [],
        },
      ],
      attributes: {
        include: [
          [
            // Use Sequelize.fn to count comments
            Sequelize.fn("COUNT", Sequelize.col("Comments.id")),
            "commentCount",
          ],
        ],
      },
      group: ["Post.id"],
    });
    return posts;
  } catch (error) {
    throw error;
  }
};
