import express from "express";
import userRouter from "../modules/users/user.routes";
import tagRouter from "../modules/tags/tag.routes";
const router = express.Router();

router.use("/Users/", userRouter);
router.use("/Tags/", tagRouter);


export default router;
