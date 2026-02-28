"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.refreshToken = exports.deleteManyUsers = exports.updateUser = exports.getOnUser = exports.createUser = exports.getAllUsers = exports.login = void 0;
const user_service_1 = require("./user.service");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const helpers_1 = require("../../../common/utils/helpers");
const getAllUsers = async (req, res) => {
    try {
        const { rows, count } = await user_service_1.UserService.getAllUsers(req.query);
        console.log(req.user);
        const response = {
            status: "success",
            data: rows,
            results: rows.length,
            total: count,
        };
        res.json(response);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.getAllUsers = getAllUsers;
const createUser = async (req, res) => {
    try {
        const { username, password, role, email, fullName } = req.body;
        const hashedPassword = await (0, helpers_1.hashingPassword)(password);
        const newUser = {
            fullName: fullName || username,
            username,
            password: hashedPassword,
            email: email || undefined,
            role: role || "user",
        };
        const user = await user_service_1.UserService.createUser(newUser);
        res.status(201).json(user);
    }
    catch (error) {
        (0, helpers_1.handleError)(error, res);
    }
};
exports.createUser = createUser;
const getOnUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await user_service_1.UserService.getUserById(id);
        res.status(200).json(user);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.getOnUser = getOnUser;
const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        if (req.body.password) {
            req.body.password = await (0, helpers_1.hashingPassword)(req.body.password);
        }
        const user = await user_service_1.UserService.updateUser(data, id);
        res.status(200).json(user);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.updateUser = updateUser;
const deleteManyUsers = async (req, res) => {
    try {
        const ids = req.body.ids;
        const user = await user_service_1.UserService.deleteManyUsers(ids);
        res.status(200).json(user);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteManyUsers = deleteManyUsers;
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await user_service_1.UserService.findByUsername(username);
        // generic error — don't reveal whether user exists or password was wrong
        const isValid = user && (await bcrypt_1.default.compare(password, user.password));
        if (!isValid) {
            res.status(401).json({ message: "Invalid credentials" });
            return;
        }
        const accessToken = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
        const refreshToken = jsonwebtoken_1.default.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
        await user_service_1.UserService.saveRefreshToken(user.id, refreshToken);
        // send refresh token as httpOnly cookie — never exposed to JS
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
        });
        res.status(200).json({
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                username: user.username,
                full_name: user.fullName,
                role: user.role,
            },
        });
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.login = login;
const refreshToken = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            res.status(401).json({ message: "No refresh token provided" });
            return;
        }
        const payload = jsonwebtoken_1.default.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const user = await user_service_1.UserService.getUserById(payload.id);
        if (!user || user.refreshToken !== refreshToken) {
            res.status(401).json({ message: "Invalid refresh token" });
            return;
        }
        const newAccessToken = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
        const newRefreshToken = jsonwebtoken_1.default.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
        await user_service_1.UserService.saveRefreshToken(user.id, newRefreshToken);
        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
        });
        res.status(200).json({ accessToken: newAccessToken });
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.refreshToken = refreshToken;
const logout = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        const payload = jsonwebtoken_1.default.verify(token, process.env.JWT_REFRESH_SECRET);
        if (token) {
            await user_service_1.UserService.saveRefreshToken(payload.id, null);
        }
        res.clearCookie("refreshToken");
        res.status(200).json({ message: "Logged out successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.logout = logout;
//# sourceMappingURL=user.controller.js.map