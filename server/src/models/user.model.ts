import mongoose, { Schema, Document } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

interface IUserMethods {
    isPasswordCorrect(password: string): Promise<boolean>;
    generateAccessToken(sessionId: string): string;
    generateRefreshToken(): string;
}

export interface IUser extends Document, IUserMethods {
    username: string;
    email: string;
    fullName: string;
    phoneNumber: string;
    password: string;
    refreshToken?: string;
    createdAt: Date;
    updatedAt: Date;
}

// 3. Tạo Schema
const userSchema = new Schema<IUser, {}, IUserMethods>(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true, 
            trim: true,
        },
        fullName: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },
        phoneNumber: {
            type: String,
            required: [true, "Phone number is required"],
            unique: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        refreshToken: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// 4. Middleware: Hash mật khẩu
userSchema.pre<IUser>("save", async function () {
    // Kiểm tra nếu password không thay đổi thì thoát ra luôn
    if (!this.isModified("password")) return;

    try {
        this.password = await bcrypt.hash(this.password, 10);
    } catch (error: any) {
        throw error; 
    }
});

// 5. Implement các Instance Methods
userSchema.methods.isPasswordCorrect = async function (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function (sessionId: string): string {
    return jwt.sign(
        {
            _id: this._id.toString(),
            email: this.email,
            username: this.username,
            fullName: this.fullName,
            sessionId: String(sessionId), // 🔑 Nhúng sessionId để middleware verify với Redis
        },
        process.env.ACCESS_TOKEN_SECRET as string,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1d",
        }
    );
};

userSchema.methods.generateRefreshToken = function (): string {
    return jwt.sign(
        {
            _id: this._id.toString(),
        },
        process.env.REFRESH_TOKEN_SECRET as string,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "10d",
        }
    );
};

// 6. Xuất Model
export const User = mongoose.model<IUser>("User", userSchema);