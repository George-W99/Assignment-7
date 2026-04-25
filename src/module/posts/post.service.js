import { PostModel } from "../../database/model/post.model.js";
import { UserModel } from "../../database/model/user.model.js";
import { CommentModel } from "../../database/model/comment.model.js";
import { sequelize } from "../../database/connection.js";

export const createNewPost = async (req, res) => {
  const { title, content, userID } = req.body;

  const newPost = new PostModel({ title, content, userID });
  await newPost.save();

  return res.status(201).json({ message: "Post created successfully." });
};

export const deletePost = async (req, res) => {
  const { postId } = req.params;
  const { userID } = req.body;

  const post = await PostModel.findByPk(postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  if (post.userID !== userID) {
    return res
      .status(403)
      .json({ message: "You are not authorized to delete this post." });
  }

  await post.destroy();
  return res.status(200).json({ message: "Post deleted." });
};

export const getPostDetails = async (req, res) => {
  const posts = await PostModel.findAll({
    attributes: ["id", "title"],
    include: [
      {
        model: UserModel,
        attributes: ["id", "name"],
      },
      {
        model: CommentModel,
        attributes: ["id", "content"],
      },
    ],
  });

  return res.status(200).json(posts);
};

export const getPostCommentCount = async (req, res) => {
  const posts = await PostModel.findAll({
    attributes: [
      "id",
      "title",

      [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"],
    ],
    include: [
      {
        model: CommentModel,
        attributes: [],
      },
    ],
    group: ["Posts.id"],
  });

  return res.status(200).json(posts);
};
