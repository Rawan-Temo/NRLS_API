import { userRepository } from "../../modules/users/handlers/user.repository";
import { hashingPassword } from "../utils/helpers";





export const createDefaultUser = async()=>{
    try {
        const admin = await userRepository.findByUsername("admin");
        if (!admin) {
            await userRepository.create({
                username: "admin",
                password: await hashingPassword("admin123"),
                role: "admin",
                fullName: "Admin User",
                email: "admin@123",
            });
        }
        console.log("Default admin user created or already exists.");
        
    } catch (error) {
        console.error("Error creating default user:", error);
    }
}