"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./handlers/user.controller");
const validate_1 = require("../../common/middlewares/validate");
const user_validation_1 = require("./types/user.validation");
const authMiddleware_1 = require("../../common/middlewares/authMiddleware");
const userFields = ["username", "id", "email", "fullName", "role", "active", "createdAt", "updatedAt"];
const router = express_1.default.Router();
// Define user-related routes here
router
    .route("/")
    .get(authMiddleware_1.authenticateToken, (0, validate_1.validateQuery)(userFields), user_controller_1.getAllUsers)
    .post((0, validate_1.validate)(user_validation_1.createUserSchema), user_controller_1.createUser);
router.route("/login").post(user_controller_1.login);
router.route("/refreshToken").post(user_controller_1.refreshToken);
router.route("/logout").post(user_controller_1.logout);
router.route("/delete-many").delete(user_controller_1.deleteManyUsers);
// T extends the post function itself u can set the request body
router.route("/:id").get(user_controller_1.getOnUser).patch(user_controller_1.updateUser);
exports.default = router;
//# sourceMappingURL=user.routes.js.map