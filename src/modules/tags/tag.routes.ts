import express from "express";
import { createTag, deleteManyTags, getAllTags, getTagById, updateTag } from "./handlers/tag.controller";
import { validate, validateQuery } from "../../common/middlewares/validate";
import { createTagSchema } from "./types/tag.validate";
import { TagQueryDto } from "./types/tag.types";
import { authenticateToken } from "../../common/middlewares/authMiddleware";
const userFields = ["nameAr", "nameKu","nameEn","slug", "createdAt", "updatedAt"];
const router = express.Router();
// Define user-related routes here
router
  .route("/")
  .get(authenticateToken ,validateQuery<TagQueryDto>(userFields), getAllTags)
  .post(validate(createTagSchema), createTag);



router.route("/delete-many").delete(deleteManyTags);

router.route("/:id").get(getTagById).patch(updateTag);

export default router;
