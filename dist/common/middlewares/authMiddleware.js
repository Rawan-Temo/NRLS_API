"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.allowedTo = exports.authenticateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_service_1 = require("../../modules/users/handlers/user.service");
const helpers_1 = require("../utils/helpers");
const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader?.split(" ")[1];
        if (!token) {
            res.status(401).json({ message: "No token provided" });
            return;
        }
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_ACCESS_SECRET);
        const foundUser = await user_service_1.UserService.getUserById(decoded.id);
        if (!foundUser) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }
        req.user = foundUser;
        next();
    }
    catch (error) {
        (0, helpers_1.handleError)(error, res);
    }
};
exports.authenticateToken = authenticateToken;
const allowedTo = (...roles) => {
    return (req, res, next) => {
        const currentUser = res.locals.currentUser;
        if (!currentUser) {
            res.status(401).json({ status: "fail", message: "Unauthorized" });
            return;
        }
        if (!roles.includes(currentUser.role)) {
            res.status(403).json({ status: "fail", message: "Forbidden" });
            return;
        }
        next();
    };
};
exports.allowedTo = allowedTo;
//# sourceMappingURL=authMiddleware.js.map