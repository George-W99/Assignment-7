import express from "express";
import { port } from "../config/env.service.js";
import { databaseConnection, databaseSync } from "./database/connection.js";
import UserApi from "./module/users/user.controller.js";
import PostApi from "./module/posts/post.controller.js";
import CommentApi from "./module/comment/comment.controller.js";

export const bootstrap = async () => {
  const app = express();
  app.use(express.json());
  app.use("/users", UserApi);
  app.use("/posts", PostApi);
  app.use("/comments", CommentApi);

  await databaseConnection();
  await databaseSync();

  app.listen(port, () => {
    console.log("server is running on", port);
  });
};
