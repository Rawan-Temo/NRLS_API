"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDefaultUser = void 0;
const user_repository_1 = require("../../modules/users/handlers/user.repository");
const helpers_1 = require("../utils/helpers");
const createDefaultUser = async () => {
    try {
        const admin = await user_repository_1.userRepository.findByUsername("admin");
        if (!admin) {
            await user_repository_1.userRepository.create({
                username: "admin",
                password: await (0, helpers_1.hashingPassword)("admin123"),
                role: "admin",
                fullName: "Admin User",
                email: "admin@123",
            });
        }
        console.log("Default admin user created or already exists.");
    }
    catch (error) {
        console.error("Error creating default user:", error);
    }
};
exports.createDefaultUser = createDefaultUser;
//# sourceMappingURL=createDefaultUser.js.map