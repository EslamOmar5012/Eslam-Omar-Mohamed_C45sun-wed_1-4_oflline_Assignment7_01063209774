// Import models
import User from "./models/User.js";
import Post from "./models/Post.js";
import Comment from "./models/Comment.js";

// Define associations
// User → Post (One-to-Many)
User.hasMany(Post, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
Post.belongsTo(User, {
  foreignKey: "userId",
});

// Post → Comment (One-to-Many)
Post.hasMany(Comment, {
  foreignKey: "postId",
  onDelete: "CASCADE",
});
Comment.belongsTo(Post, {
  foreignKey: "postId",
});

// User → Comment (One-to-Many)
User.hasMany(Comment, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
Comment.belongsTo(User, {
  foreignKey: "userId",
});

// Export models and database utilities
export {
  checkDBConnection,
  SyncDBConnection,
  sequelize,
} from "./connection.db.js";

export { User, Post, Comment };
