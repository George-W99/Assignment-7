import { Router } from "express";
import {
  createNewPost,
  deletePost,
  getPostDetails,
  getPostCommentCount,
} from "./post.service.js";

const router = Router();

router.get("/details", getPostDetails);
router.get("/comment-count", getPostCommentCount);

router.post("/", createNewPost);
router.delete("/:postId", deletePost);

export default router;
