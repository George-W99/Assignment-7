import { Sequelize } from "sequelize";
import {
  databaseName,
  databasePassword,
  databaseUser,
} from "../../config/env.service.js";

export const sequelize = new Sequelize(
  databaseName,
  databaseUser,
  databasePassword,
  {
    host: "localhost",
    dialect: "mysql",
  }
);

export const databaseConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection Succefully");
  } catch (err) {
    console.error("Failed", err);
  }
};

export const databaseSync = async () => {
  try {
    const { UserModel } = await import("./model/user.model.js");
    const { PostModel } = await import("./model/post.model.js");
    const { CommentModel } = await import("./model/comment.model.js");
    UserModel.hasMany(PostModel, { foreignKey: "userID" });
    PostModel.belongsTo(UserModel, { foreignKey: "userID" });

    PostModel.hasMany(CommentModel, { foreignKey: "postID" });
    CommentModel.belongsTo(PostModel, { foreignKey: "postID" });

    UserModel.hasMany(CommentModel, { foreignKey: "userID" });
    CommentModel.belongsTo(UserModel, { foreignKey: "userID" });
    await sequelize.sync();
  } catch (err) {
    console.error(err);
  }
};
