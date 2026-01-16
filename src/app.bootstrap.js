import express from "express";
import morgan from "morgan";
import path from "path";
import { PORT } from "../config/index.js";
import { checkDBConnection, SyncDBConnection } from "./db/index.js";

import usersRoutes from "./modules/users/users.routes.js";
import postsRoutes from "./modules/posts/posts.routes.js";
import commentsRoutes from "./modules/comments/comments.routes.js";

function bootstrap() {
  const app = express();

  //middlewares
  app.use(express.json()); // Parse JSON request bodies
  if (process.env.NODE_ENV === "development") app.use(morgan("combined"));

  //DB
  checkDBConnection();
  SyncDBConnection();

  //routing
  app.use("/users", usersRoutes);
  app.use("/posts", postsRoutes);
  app.use("/comments", commentsRoutes);

  // Error handler (must be after all routes)
  app.use((err, req, res, next) => {
    console.error("Error:", err);

    // Handle Sequelize validation errors
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        error: "Validation error",
        details: err.errors.map((e) => e.message),
      });
    }

    // Handle Sequelize unique constraint errors
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        error: "Duplicate entry",
        details: err.errors.map((e) => e.message),
      });
    }

    // Handle Sequelize database errors
    if (err.name === "SequelizeDatabaseError") {
      return res.status(400).json({
        success: false,
        error: "Database error",
        message: err.message,
      });
    }

    // Handle other
    return res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  });

  app.listen(PORT, (error) => {
    if (error) {
      console.log("Server error : ", error);
      return;
    }

    console.log("Server is running on port 3000 🚀");
  });
}

export default bootstrap;
