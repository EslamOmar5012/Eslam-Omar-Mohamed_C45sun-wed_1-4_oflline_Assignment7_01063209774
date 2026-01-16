import { User } from "../../db/index.js";

// Create user (signup)
export const createUser = async (userData) => {
  try {
    // Check if email already exists
    const existingUser = await User.findOne({ where: { email: userData.email } });
    if (existingUser) {
      throw new Error("Email already exists");
    }

    // Use build() then save()
    const user = User.build(userData);
    await user.save();
    return user;
  } catch (error) {
    throw error;
  }
};

// Create or update user (upsert)
export const upsertUser = async (id, userData) => {
  try {
    const [user, created] = await User.upsert(
      { id, ...userData },
      { validate: false }
    );
    return { user, created };
  } catch (error) {
    throw error;
  }
};

// Find user by email
export const findUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ where: { email } });
    return user;
  } catch (error) {
    throw error;
  }
};

// Get user by ID (exclude role)
export const getUserById = async (id) => {
  try {
    const user = await User.findByPk(id, {
      attributes: { exclude: ["role"] },
    });
    return user;
  } catch (error) {
    throw error;
  }
};
