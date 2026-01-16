import * as userService from "./users.service.js";

// POST /users/signup
export const signup = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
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

// PUT /users/:id
export const upsertUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { user, created } = await userService.upsertUser(id, req.body);
    res.status(created ? 201 : 200).json({
      success: true,
      message: created ? "User created" : "User updated",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /users/by-email?email=user@example.com
export const findByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({
        success: false,
        error: "Email query parameter is required",
      });
    }
    
    const user = await userService.findUserByEmail(email);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }
    
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

// GET /users/:id
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }
    
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};
