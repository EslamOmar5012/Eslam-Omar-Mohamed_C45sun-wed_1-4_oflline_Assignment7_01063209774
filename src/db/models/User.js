import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true, // Built-in email validation
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          // Custom validation method
          if (value.length <= 6) {
            throw new Error("Password must be greater than 6 characters");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
      allowNull: false,
    },
  },
  {
    timestamps: true, // Enable createdAt and updatedAt
    hooks: {
      beforeCreate: (user) => {
        // Hook to check name length before creating
        if (user.name.length <= 2) {
          throw new Error("Name must be greater than 2 characters");
        }
      },
    },
  }
);

export default User;
