import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";

export class PostModel extends Model {}

PostModel.init(
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    userID: {
      type: DataTypes.INTEGER,
      allowNull: false,

      references: {
        model: "Users",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Posts",
    paranoid: true,
  }
);
