"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    username: zod_1.z.string().min(3).max(30),
    password: zod_1.z.string().min(6),
    email: zod_1.z.string().email().optional(),
    fullName: zod_1.z.string().optional(),
    role: zod_1.z.string().optional(),
    active: zod_1.z.boolean().optional(),
});
//# sourceMappingURL=user.validation.js.map