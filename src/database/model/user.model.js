import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export const UserModel = sequelize.define(
  "User",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password length is not valid");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM,
      values: ["user", "admin"],
      allowNull: false,
    },
  },
  {
    tableName: "Users",
    hooks: {
      beforeCreate: (user) => {
        const checkNameLength = (name) => {
          if (name.length <= 2) {
            throw new Error("Name length must be greater than 2 characters");
          }
        };
        checkNameLength(user.name);
      },
    },
  }
);
