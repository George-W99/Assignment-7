import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";

export class CommentModel extends Model {}

CommentModel.init(
  {
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    postID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Posts",
        key: "id",
      },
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
    modelName: "Comments",
  }
);
