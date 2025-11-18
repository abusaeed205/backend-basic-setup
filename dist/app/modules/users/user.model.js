import { Model, Schema, model } from "mongoose";
// Schema
const useschema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    isPasswordSet: { type: Boolean, required: true, default: false },
    password: { type: String, required: true },
    role: {
        type: String,
        required: true,
        enum: ["user", "student", "instructor", "admin", "superAdmin"],
    },
    profilePic: { type: String, required: true },
    isActive: { type: Boolean, required: true, default: true },
    isDaleted: { type: Boolean, required: true, default: false },
});
export const UserModel = new Model("user", useschema);
//# sourceMappingURL=user.model.js.map