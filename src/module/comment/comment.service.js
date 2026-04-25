import { CommentModel } from "../../database/model/comment.model.js";
import { UserModel } from "../../database/model/user.model.js";
import { PostModel } from "../../database/model/post.model.js";
import { Op } from "sequelize";

export const createBulkComments = async (req, res) => {
  const { comments } = req.body;

  await CommentModel.bulkCreate(comments);

  return res.status(201).json({ message: "comments created." });
};

export const updateComment = async (req, res) => {
  const { commentId } = req.params;
  const { userID, content } = req.body;

  const comment = await CommentModel.findByPk(commentId);

  if (!comment) {
    return res.status(404).json({ message: "comment not found." });
  }

  if (comment.userID !== userID) {
    return res
      .status(403)
      .json({ message: "You are not authorized to update this comment." });
  }

  comment.content = content;
  await comment.save();

  return res.status(200).json({ message: "Comment updated." });
};

export const findOrCreateComment = async (req, res) => {
  const { postId, userId, content } = req.body;

  const [comment, created] = await CommentModel.findOrCreate({
    where: { postID: postId, userID: userId, content },
    defaults: { postID: postId, userID: userId, content },
  });

  return res.status(200).json({ comment, created });
};

export const searchComments = async (req, res) => {
  const { word } = req.query;

  const { count, rows } = await CommentModel.findAndCountAll({
    where: {
      content: { [Op.like]: `%${word}%` },
    },
  });

  if (count === 0) {
    return res.status(404).json({ message: "no comments found." });
  }

  return res.status(200).json({ count, comments: rows });
};

export const getNewestComments = async (req, res) => {
  const { postId } = req.params;

  const comments = await CommentModel.findAll({
    where: { postID: postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
    attributes: ["id", "content", "createdAt"],
  });

  return res.status(200).json(comments);
};

export const getCommentDetails = async (req, res) => {
  const { id } = req.params;

  const comment = await CommentModel.findByPk(id, {
    attributes: ["id", "content"],
    include: [
      {
        model: UserModel,
        attributes: ["id", "name", "email"],
      },
      {
        model: PostModel,
        attributes: ["id", "title", "content"],
      },
    ],
  });

  if (!comment) {
    return res.status(404).json({ message: "no comment found" });
  }

  return res.status(200).json(comment);
};
