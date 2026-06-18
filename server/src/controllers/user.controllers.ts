import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/ApiError";
import { User } from "../models/user.model";
import { ApiResponse } from "../utils/ApiResponse";
import { createSession, deleteSession } from "../services/redis/index";

/** 
 * Hàm hỗ trợ tạo Access và Refresh Tokens
 */
const generateAccessAndRefereshTokens = async (userId: string, sessionId: string) => {
    try {
        const user = await User.findById(userId);
        if (!user) throw new ApiError(404, "User not found");

        const accessToken = user.generateAccessToken(sessionId);
        const refreshToken = user.generateRefreshToken(sessionId);

        // Sử dụng findByIdAndUpdate để đảm bảo ghi đè trực tiếp vào DB
        await User.findByIdAndUpdate(userId, {
            $set: { refreshToken: sessionId }
        });
        
        console.log(`[Auth] Session persisted to DB: User=${userId}, SID=${sessionId}`);

        return { accessToken, refreshToken };
    } catch (error) {
        console.error("[Auth] Token generation error:", error);
        throw new ApiError(500, "Something went wrong while generating tokens");
    }
};

export const registerUser = asyncHandler(async (req: Request, res: Response) => {
    const { fullName, email, username, password, phoneNumber, confirmPassword } = req.body;

    if (
        [fullName, email, username, password, phoneNumber, confirmPassword].some(
            (field) => field?.trim() === ""
        )
    ) {
        throw new ApiError(400, "All fields are required");
    }

    if (password !== confirmPassword) {
        throw new ApiError(400, "Password and confirm password do not match");
    }
    const existedUser = await User.findOne({
        $or: [{ username }, { email }, { phoneNumber }]
    });

    if (existedUser) {
        throw new ApiError(409, "User with this email, username or phone number already exists");
    }

    const user = await User.create({
        fullName,
        email,
        password,
        phoneNumber,
        username: username.toLowerCase()
    });

    const createdUser = await User.findById(user._id).select("-password -refreshToken");

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user");
    }

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User registered successfully")
    );
});

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (!username) {
        throw new ApiError(400, "Username is required");
    }

    const user = await User.findOne({ username });

    if (!user) {
        throw new ApiError(404, "User does not exist");
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials");
    }

    // Tạo session mới → tự động kick session cũ nếu đang tồn tại (Single Session)
    const sessionId = await createSession(user._id.toString());

    const { accessToken, refreshToken } = await generateAccessAndRefereshTokens(
        user._id.toString(),
        sessionId
    );

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken");

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: (process.env.NODE_ENV === "production" ? "strict" : "lax") as "strict" | "lax",
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200,
                { user: loggedInUser, accessToken, refreshToken },
                "User logged in successfully"
            )
        );
});

export const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;

    return res.status(200).json(
        new ApiResponse(
            200,
            user,
            "User fetched successfully"
        )
    );
});

export const logoutUser = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const sessionId = (req as any).sessionId; // được gán bởi verifyJWT

    // Xóa refreshToken trong DB
    await User.findByIdAndUpdate(
        user._id,
        { $unset: { refreshToken: 1 } },
        { new: true }
    );

    // Xóa session khỏi Redis (atomic)
    if (sessionId) {
        await deleteSession(user._id.toString(), sessionId);
    }

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: (process.env.NODE_ENV === "production" ? "strict" : "lax") as "strict" | "lax",
    };

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(200, {}, "User logged out successfully"));
});

export const updateUserProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { fullName, email, phoneNumber, avatar, bio } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
        user._id,
        {
            $set: {
                ...(fullName && { fullName }),
                ...(email && { email }),
                ...(phoneNumber && { phoneNumber }),
                ...(avatar && { avatar }),
                ...(bio && { bio }),
            }
        },
        { new: true }
    ).select("-password -refreshToken");

    if (!updatedUser) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json(
        new ApiResponse(200, updatedUser, "Profile updated successfully")
    );
});
