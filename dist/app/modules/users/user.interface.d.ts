export default interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    isPasswordSet: boolean;
    password: string;
    role: "user" | "student" | "instructor" | "admin" | "superAdmin";
    profilePic: string;
    isActive: boolean;
    isDaleted: boolean;
}
//# sourceMappingURL=user.interface.d.ts.map