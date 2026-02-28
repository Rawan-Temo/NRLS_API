"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = void 0;
exports.hashingPassword = hashingPassword;
const bcrypt_1 = __importDefault(require("bcrypt"));
const client_1 = require("../../generated/prisma/client");
async function hashingPassword(password) {
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    return hashedPassword;
}
const handleError = (error, res) => {
    if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        const field = error.meta?.target?.[0] ?? "field";
        switch (error.code) {
            // Unique constraint violation
            case "P2002":
                res.status(400).json({
                    message: `${field} is already taken`,
                    detail: process.env.NODE_ENV === "production" ? null : error.meta,
                });
                return;
            // Foreign key constraint violation
            case "P2003":
                res.status(400).json({
                    message: "Referenced record does not exist",
                    detail: process.env.NODE_ENV === "production" ? null : error.meta,
                });
                return;
            // Record not found (e.g. update/delete on non-existent row)
            case "P2001":
            case "P2025":
                res.status(404).json({
                    message: "Record not found",
                });
                return;
            // Null constraint violation
            case "P2011":
                res.status(400).json({
                    message: `Field '${field}' cannot be null`,
                });
                return;
            // Value too long for column
            case "P2000":
                res.status(400).json({
                    message: `Value too long for field '${field}'`,
                });
                return;
            // Required relation record not found
            case "P2015":
                res.status(404).json({
                    message: "Related record not found",
                });
                return;
            // Invalid value for column type
            case "P2023":
                res.status(400).json({
                    message: "Invalid input format",
                    detail: process.env.NODE_ENV === "production" ? null : error.meta,
                });
                return;
        }
    }
    // ------------------------------------------------
    // Prisma validation errors (schema mismatch — dev bug)
    // ------------------------------------------------
    if (error instanceof client_1.Prisma.PrismaClientValidationError) {
        console.error("Prisma validation error:", error.message);
        res.status(400).json({ message: "Invalid request data" });
        return;
    }
    // ------------------------------------------------
    // Prisma connection errors
    // ------------------------------------------------
    if (error instanceof client_1.Prisma.PrismaClientInitializationError) {
        console.error("Prisma init error:", error.message);
        res.status(500).json({ message: "Service temporarily unavailable" });
        return;
    }
    // ------------------------------------------------
    // JWT errors
    // ------------------------------------------------
    if (error.name === "JsonWebTokenError") {
        res.status(401).json({ message: "Invalid token" });
        return;
    }
    if (error.name === "TokenExpiredError") {
        res.status(401).json({ message: "Token expired" });
        return;
    }
    if (error.name === "NotBeforeError") {
        res.status(401).json({ message: "Token not yet valid" });
        return;
    }
    // ------------------------------------------------
    // Fallback
    // ------------------------------------------------
    res.status(500).json({ message: "Internal server error" });
};
exports.handleError = handleError;
//# sourceMappingURL=helpers.js.map