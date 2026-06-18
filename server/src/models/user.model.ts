import mongoose, { Schema, Model } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// 1. Interface cho các thuộc tính của User
export interface IUser {
    username: string;
    email: string;
    fullName: string;
    phoneNumber: string;
    password: string;
    avatar?: string;
    bio?: string;
    refreshToken?: string;
    createdAt: Date;
    updatedAt: Date;
}

// 2. Interface cho các Instance Methods
export interface IUserMethods {
    isPasswordCorrect(password: string): Promise<boolean>;
    generateAccessToken(sessionId: string): string;
    generateRefreshToken(sessionId: string): string;
}

// 3. Type cho Model (kết hợp properties và methods)
export type UserModel = Model<IUser, {}, IUserMethods>;

// 4. Tạo Schema
const userSchema = new Schema<IUser, UserModel, IUserMethods>(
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
        avatar: {
            type: String, // URL từ cloudinary hoặc service khác
            default: ""
        },
        bio: {
            type: String,
            default: ""
        },
        refreshToken: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// 5. Middleware: Hash mật khẩu
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    try {
        this.password = await bcrypt.hash(this.password, 10);
    } catch (error: any) {
        throw error;
    }
});

// 6. Implement các Instance Methods
userSchema.methods.isPasswordCorrect = async function (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function (sessionId: string): string {
    const secret = process.env.ACCESS_TOKEN_SECRET;
    if (!secret) {
        throw new Error("ACCESS_TOKEN_SECRET is not defined");
    }
    const expiry = process.env.ACCESS_TOKEN_EXPIRY || "1d";
    
    return jwt.sign(
        {
            _id: (this as any)._id.toString(),
            email: this.email,
            username: this.username,
            fullName: this.fullName,
            sessionId: String(sessionId), 
        },
        secret,
        {
            expiresIn: expiry as any,
        }
    );
};

userSchema.methods.generateRefreshToken = function (sessionId: string): string {
    const secret = process.env.REFRESH_TOKEN_SECRET;
    if (!secret) {
        throw new Error("REFRESH_TOKEN_SECRET is not defined");
    }
    const expiry = process.env.REFRESH_TOKEN_EXPIRY || "10d";

    return jwt.sign(
        {
            _id: (this as any)._id.toString(),
            sessionId: String(sessionId), 
        },
        secret,
        {
            expiresIn: expiry as any,
        }
    );
};

// 7. Xuất Model
export const User = mongoose.model<IUser, UserModel>("User", userSchema);